Every organisation eventually inherits software that is too valuable to retire and too fragile to ignore. Modernisation is how you keep the value while shedding the fragility. The trap is treating it as a single, heroic rewrite. The pragmatic path is incremental, measured, and reversible — disrupting the business as little as possible while steadily improving the system underneath it.

## Why "big bang" rewrites fail

The full rewrite is seductive: a clean slate, modern stack, no legacy baggage. In practice it tends to fail because:

- The old system keeps changing while the new one is built, so you are chasing a moving target.
- Business knowledge encoded in years of bug fixes is quietly lost.
- There is no value delivered until the very end — and the end keeps moving.
- Cut-over is all-or-nothing, so the risk is concentrated into a single terrifying weekend.

Incremental modernisation trades that drama for a series of small, low-risk steps that each deliver value on their own.

## Start with an honest assessment

Before changing anything, understand what you have. For each application, capture:

- **Business criticality** — how much does the organisation depend on it?
- **Technical health** — code quality, dependency currency, test coverage, operational pain.
- **Change frequency** — is this actively evolving or effectively frozen?
- **Cost** — to run, to maintain, and to staff.

Plot the portfolio on two axes — business value and technical health — and the right move for each application becomes far clearer.

## The 6 R's: choosing a disposition

A useful framework for deciding what to do with each workload:

| Strategy | What it means | When to choose it |
| -------- | ------------- | ----------------- |
| **Retire** | Decommission it | No longer delivers value |
| **Retain** | Leave it as-is for now | Works, low priority, no pressing pain |
| **Rehost** | Lift-and-shift to cloud | Need cloud benefits fast, minimal code change |
| **Replatform** | Lift-and-reshape | Small optimisations unlock real gains |
| **Refactor** | Restructure the code | Long-term agility justifies the investment |
| **Replace** | Move to SaaS or rebuild | Commodity capability or beyond economical repair |

Most portfolios end up with a mix. The discipline is choosing *consciously* rather than defaulting to refactor everything.

## The Strangler Fig pattern

When you do modernise in place, the **Strangler Fig** pattern is the safest way to do it incrementally. New functionality grows around the old system until the legacy core can be removed.

```text
            ┌──────────────┐
Request ──> │  Façade /    │ ──> New service (handles migrated routes)
            │  Routing     │
            │  layer       │ ──> Legacy system (handles the rest)
            └──────────────┘
```

1. Put a routing façade in front of the legacy system.
2. Route a single capability to a new implementation.
3. Verify it in production behind the façade.
4. Repeat, capability by capability.
5. Retire the legacy system once nothing routes to it.

Each step is small, observable, and reversible — if a migrated route misbehaves, you route it back.

## Decouple the data carefully

Data is where modernisation projects most often stall. A few principles keep it manageable:

- **Identify boundaries first.** Find the natural seams in the data before you split anything.
- **Migrate incrementally.** Move one bounded context at a time, not the whole schema at once.
- **Synchronise during transition.** Change-data-capture or dual-writes keep old and new in step while both run.
- **Validate continuously.** Reconcile records throughout the migration, not just at the end.

> **Caution:** A distributed system with a shared database is not modernised — it is a monolith with extra network hops. Decoupling the data is the part that actually buys you independence.

## Make every step safe

Incremental modernisation only works if each step is genuinely low-risk:

- **Feature flags** to switch new behaviour on and off without redeploying.
- **Parallel run** — execute old and new paths side by side and compare results before trusting the new one.
- **Automated tests** as the safety net that lets you change with confidence.
- **Observability** so you can see the effect of each change in production immediately.

## Measure what matters

Modernisation has to justify itself in business terms, not just architecture diagrams. Track:

- **Deployment frequency** and **lead time for change** — are you shipping faster?
- **Change failure rate** and **time to restore** — are you shipping more safely?
- **Operational cost** — is the new shape actually cheaper to run?
- **Developer experience** — is the team spending less time fighting the system?

If these are not improving, the modernisation is activity, not progress.

## Closing

A pragmatic modernisation is a sequence of small, deliberate, reversible decisions: assess honestly, choose a disposition per workload, strangle the legacy core one capability at a time, decouple the data with care, and measure the business outcomes throughout. Done this way, you keep delivering value the whole time — and one day you notice the legacy system is gone, with no dramatic cut-over weekend in sight.
