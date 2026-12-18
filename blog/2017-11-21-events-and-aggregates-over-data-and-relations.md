---
title: 'Events and Aggregates Beat Data'
slug: events-and-aggregates-over-data-and-relations
date: 2017-11-21
authors: [logicallymagic]
tags: [brokerprime, capital-markets, architecture, event-sourcing]
image: /img/blog/events-and-aggregates-over-data-and-relations.jpg
description: 'brokerPRIME is a resilient, self-healing, elastic, horizontally scalable collection of message-driven microservices backed by a functional database. It all comes down to one controversial decision.'
---

![Events and Aggregates Beat Data](/img/blog/events-and-aggregates-over-data-and-relations.jpg)

**brokerPRIME** is a resilient, self-healing, elastic, and horizontally scalable collection of loosely coupled message-driven microservices, deployed as containers in a clustered environment, backed by a functional database.

All of the above comes down to a simple and rather controversial design decision that made such an architecture possible, as well as easy to implement and develop. Here is the architecture's punch line:

> **"Events & Aggregates" are more important than "Data & Relations".**

<!-- truncate -->

## Why that statement is controversial

That statement goes against common and established architectural and design practices. The traditional approach values data and relations — and the result is generally a centralized system, which was not our goal.

Another reason for the approach is the **impedance mismatch** between the business model and the relational data and databases, and the large cost that mismatch has for organizations.

One of the most obvious and painful results — and one I am pretty sure we have all been there — is that no matter how well organized the data and its relations are, a simple report still requires a very long SQL statement with numerous join statements, and it gets more complex as time goes by.

**Events, by contrast, are themselves a domain concept** — and therefore the mismatch between events and the business model does not occur. If interested, read more about Domain-Driven Design and related concepts.

## What the decision looks like in practice

"Events & Aggregates" manifests itself in six design choices:

1. **No relational database** — event sourcing instead of RDBMS.
2. **Command Query Responsibility Segregation** (CQRS).
3. **Message driven** — asynchronous messages between components.
4. **Microservices** — autonomy with orchestration.
5. **Orchestration** — container scheduling and cluster management.
6. **Architecture and design sessions** — event storming, single-process design.

## 1. No relational database

First and foremost, we ditched relational database (RDBMS) altogether, opting instead for a **functional database** — in particular, **event sourcing**. The database is essentially a sequence of state-changing events. Event transactions are immutable. There is no delete operation. The store acts as the system of record and can be used to materialize the domain objects.

The benefits are concrete:

- **High performance and scalability.** As an append-only model, storing events is a far easier model to scale and optimize compared with a stereotypical relational model. Horizontal partitioning and sharding can be deployed easily.
- **Superior business intelligence.** An event-based database focuses on how something came into being, as opposed to what it came out to be. Storing only current state limits organizations to asking "what" questions; keeping the history provides an audit trail and answers to "why", "when" and "how" questions.
- **Blockchain.** Blockchain sits well with the model, because event-sourcing transactions are append-only and immutable — and blockchain-based platforms can provide both multi-asset ledger capabilities and storage infrastructure.
- **Natural language search.** With no fields, keys, keywords or indices, natural-language search with Elasticsearch provides a superior reporting system. End users can query the database without a database expert creating complex SQL.

## 2. CQRS

CQRS demands that every method should either be a **command** that performs an action or a **query** that returns data to the caller — but not both. In Bertrand Meyer's words: *"Asking a question should not change the answer."*

CQRS splits the system into separate services and lets it take full advantage of event sourcing. The pattern enhances scalability, simplifies complexity of the domain, increases flexibility, and provides greater adaptability to changing business requirements.

## 3. Message driven

"Message driven" should not be mistaken for "event driven". A **message** is an item of data sent to a specific destination. An **event** is a signal emitted by a component upon reaching a given state. A message payload can contain an encoded event.

Using only non-blocking and asynchronous messages among components guarantees loose coupling, isolation, and decoupling of runtime instances from their references. It also lets recipients consume resources only while active, hence less overhead.

Monitoring of message queues leads to load management, elasticity and flow control.

## 4. Microservices

Microservices provide agility to complex development — more so than the monolithic, large, hard-to-move codebases that traditionally power enterprise applications. But beware the challenges ahead: **microservices without orchestration ends in disaster**.

While microservices is a variant of service-oriented architecture, the style is loosely coupled, and the granularity of functionality and scope for a given service is finer. In practice, any single SOA service can be divided into multiple microservices. Microservices provide autonomy, enable greater agility, and require orchestration.

## 5. Orchestration

brokerPRIME's microservices span multiple containers, deployed across multiple server hosts. **Kubernetes** provides the orchestration and management capabilities required to deploy containers at scale for these workloads: scheduling containers across a cluster, scaling them, and managing their health over time.

Self-healing is achieved by **auto-placement, auto-restart, auto-replication and auto-scaling**.

## 6. Architecture and design sessions

Traditionally, for such complex domains, it would take weeks to create the architecture blueprints. This can be reduced to days.

**Event storming** — as explained by Alberto Brandolini — is an exploratory way of finding the problems in a domain. Greg Young suggests focusing only on one process, the purpose being to discover service boundaries. Both approaches are how the six decisions above are arrived at rather than imposed.

## The result

The architecture is a brokerage core designed for resilience, elasticity and zero downtime — where degraded components recover in the background rather than stopping the business, and where the recovery story is a designed-in property rather than an operational improvisation.

## Sources

- Original article: [Anatomy of a Resilient, Self-healing, and Elastic Architecture](https://www.linkedin.com/pulse/anatomy-resilient-self-healing-elastic-architecture-hamid-jahanzad) — Hamid Jahanzad, November 21, 2017
- Product documentation: [brokerPRIME — a resilient, self-healing, elastic brokerage platform](/products/capital-markets/brokerprime)
- Related: [CQRS and Event Sourcing in Practice](/blog/cqrs-and-event-sourcing-in-practice)
- Related: [Self-Healing Brokerage Architecture](/blog/self-healing-brokerage-architecture)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
- Trade8 website: [trade8.dev](https://trade8.dev/)
- Trade8 source on GitHub: [github.com/Trade8-dev/trade8](https://github.com/Trade8-dev/trade8)
