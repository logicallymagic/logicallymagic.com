---
title: 'CQRS and Event Sourcing in Practice'
slug: cqrs-and-event-sourcing-in-practice
date: 2017-12-05
authors: [logicallymagic]
tags: [brokerprime, capital-markets, architecture, event-sourcing]
image: /img/blog/cqrs-and-event-sourcing-in-practice.jpg
description: 'Event sourcing records state as an immutable sequence of events; CQRS separates commands from queries. Here is how the two patterns actually behave in a brokerage core.'
---

![CQRS and Event Sourcing in Practice](/img/blog/cqrs-and-event-sourcing-in-practice.jpg)

Two architectural patterns carry brokerPRIME: **event sourcing** and **CQRS**. Used together they turn recovery from an operational improvisation into a property of the design.

They are also frequently misunderstood, so it is worth being concrete about what each does and what it costs.

<!-- truncate -->

## Event sourcing, concretely

An event-sourced system records every state change as an event in an append-only log. The system's state is derived by folding events, not by overwriting rows. The history is the truth; the current state is a projection of it.

In a brokerage core the events are expressed in business terms:

- `OrderAccepted` — the order passed pre-trade checks.
- `OrderRouted` — the order was sent to a venue.
- `ExecutionReceived` — a fill arrived from the venue.
- `OrderCancelled` — the order was cancelled, with a reason.

Each event carries an order identifier, a sequence number, a timestamp, and the data the change requires. Events are ordered per aggregate — per order — so replaying them produces exactly the same state.

The design rule is that events describe **facts, not commands**. A command says "cancel this order"; the event says "order was cancelled." A later cancellation of a cancellation is another event, not an edit.

## What event sourcing buys, and what it costs

**Buys:**

- **Audit trail** — the complete, ordered record of how a state came to be.
- **Replay** — reconstruct any state, or any historical state, from the log.
- **Recovery** — after a failure, the answer to "what state is the system in?" is "replay and see" — and it will be the same state as before.
- **Analytics** — questions about *why*, *when* and *how* remain answerable because history is kept.
- **Scalability** — append-only storage is easy to partition and shard.

**Costs:**

- **Storage grows** — you keep every state change, not just the latest.
- **Schema evolution** — events written years ago must still be understood; versioning events is real work.
- **Projection lag** — read models are derived, so they can lag the log.
- **Discipline** — a model that mixes commands and queries defeats the pattern.

These costs are why event sourcing is not a default. In a domain where the audit trail is a regulatory requirement and recovery is a business necessity, they are worth paying.

## CQRS, concretely

CQRS separates the write path from the read path: **commands** produce events, and **queries** read optimised projections.

The benefit is that read performance and write correctness are tuned independently. A large reporting query does not interfere with order processing; the write model stays small and focused on correctness.

The pattern is also how event sourcing becomes practical at scale: the projection that answers a query is rebuilt from the log whenever its shape changes, and the command side never has to know what queries will be asked.

**One caution:** CQRS is often described as "separate read and write databases". That is one implementation. The essential property is the separation of responsibilities — every method either changes state or returns data, but not both — and that property can be held inside a single service.

## Idempotency and exactly-once effects

In a message-driven system, messages can be delivered more than once. A broker might redeliver an event after a timeout even though the consumer already processed it.

The system must therefore be **idempotent**: processing the same event twice produces the same state. The usual mechanism is an event sequence number or unique event ID recorded with the state change, so a duplicate is detected and ignored.

That is what allows the system to promise **exactly-once effects** without pretending that exactly-once delivery exists. The effect is applied once; duplicate deliveries are harmless.

## Why this matters in brokerage

Brokerage has requirements general-purpose software rarely has:

- **Correctness above all.** A duplicated or lost order is unacceptable.
- **Regulatory auditability.** Every state change must be explainable.
- **Zero tolerance for downtime** during market hours.
- **Elastic response to load** — opens, closes, news events.

An event-sourced, CQRS architecture is not fashion; it is the shape of solution those requirements demand.

## The operational payoff

The interesting difference is not that failures are prevented — they are not — but that **recovery is a designed-in property**. In a mutable-state system, after a failure the first question is "what state is the system in?", and often there is no definitive answer.

With event sourcing, after a failure the service replays its event history and arrives at a state that is known, consistent and identical to the state it had before. There is no ambiguity to resolve.

## Sources

- Original article: [Anatomy of a Resilient, Self-healing, and Elastic Architecture](https://www.linkedin.com/pulse/anatomy-resilient-self-healing-elastic-architecture-hamid-jahanzad) — Hamid Jahanzad, November 21, 2017
- Product documentation: [brokerPRIME — a resilient, self-healing, elastic brokerage platform](/products/capital-markets/brokerprime)
- Related: [Events and Aggregates Beat Data](/blog/events-and-aggregates-over-data-and-relations)
- Related: [Self-Healing Brokerage Architecture](/blog/self-healing-brokerage-architecture)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
- Trade8 website: [trade8.dev](https://trade8.dev/)
- Trade8 source on GitHub: [github.com/Trade8-dev/trade8](https://github.com/Trade8-dev/trade8)
