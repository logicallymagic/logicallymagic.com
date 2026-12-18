---
title: 'Microservices Need Orchestration'
slug: microservices-need-orchestration
date: 2017-12-19
authors: [logicallymagic]
tags: [brokerprime, capital-markets, architecture, kubernetes]
image: /img/blog/microservices-need-orchestration.jpg
description: 'Microservices without orchestration ends in disaster. How brokersPRIME uses containers, Kubernetes scheduling, and event storming to get autonomy without chaos.'
---

![Microservices Need Orchestration](/img/blog/microservices-need-orchestration.jpg)

Microservices have an excellent reputation and a poor track record, for one reason: the architecture is easy to draw and hard to operate.

brokerPRIME's answer is to treat orchestration and design method as part of the architecture rather than as afterthoughts.

<!-- truncate -->

## Why microservices are tempting

Microservices provide agility to complex development — more so than the monolithic, large, hard-to-move codebases that traditionally power enterprise applications. Teams ship independently; a change to one service does not require re-deploying everything.

They are a variant of the service-oriented architecture style, with a few differences: microservices are loosely coupled, and the granularity of functionality and scope for a given service is finer. In practice, any single SOA service can be divided into multiple microservices.

Autonomy and agility are real. So is the sentence that usually follows the word "microservices" in a serious discussion: **microservices without orchestration ends in disaster.**

## What "orchestration" means here

brokerPRIME's microservices span multiple containers, deployed across multiple server hosts. **Kubernetes** provides the orchestration and management capabilities required to deploy containers at scale for these workloads:

- **Scheduling** containers across a cluster.
- **Scaling** them — up and down — as load changes.
- **Managing the health** of containers over time.

**Self-healing** is achieved by auto-placement, auto-restart, auto-replication and auto-scaling. Those four capabilities are what turn "containers on servers" into an operational promise.

## The non-functional requirements it has to meet

An orchestration layer for a brokerage is judged on properties that are not visible in a demo:

| Property | What achieves it |
|---|---|
| **Contained failure** | A service failure is isolated; ordering does not stop because a reporting service restarted |
| **Non-blocking flow** | Messages are durable in the stream; a slow consumer does not block the producer |
| **Elasticity** | Capacity is added for busy services without scaling the whole platform |
| **Zero downtime during market hours** | Health checks and rescheduling keep the venue up |
| **Degraded-mode operation** | Circuit breaking isolates a failing downstream; backpressure signals a slow consumer |

## Asynchronous messages as the connective tissue

Microservices in brokerPRIME communicate through a **durable event stream** rather than synchronous calls. That is what makes container orchestration survivable: if a service is restarting, messages queue until it catches up.

"Message driven" should not be mistaken for "event driven". A message is an item of data sent to a specific destination. An event is a signal emitted by a component upon reaching a given state. A message payload can contain an encoded event.

Using only non-blocking and asynchronous messages among components guarantees loose coupling, isolation, and decoupling of runtime instances from their references. It also lets recipients consume resources only while active. Monitoring of message queues leads to load management, elasticity and flow control.

## Design sessions: event storming

Traditionally, for such complex domains, it would take weeks to create the architecture blueprints. This can be reduced to days.

**Event storming** — as explained by Alberto Brandolini — is an exploratory way of finding the problems in a domain. Greg Young suggests focusing only on one process, the purpose being to discover service boundaries.

That matters because microservices are a **decomposition** decision as much as a technology decision. A service boundary in the wrong place costs more than any tooling can recover: distributed transactions across chatty services, duplicated models, and changes that span five repositories.

## A checklist for microservice proposals

When a system proposes microservices, the useful questions are operational:

1. **What is the orchestration model?** If the answer is "we will figure it out", the architecture is incomplete.
2. **How do services communicate?** Durable streams with backpressure, or synchronous chains that fail together?
3. **Where are service boundaries drawn — from domains or from org charts?**
4. **What happens when a service restarts mid-flight?** Messages queued, or requests lost?
5. **How is a consumer that cannot keep up handled?** Backpressure or data loss?
6. **How does the platform scale a single busy service?** Independently, or all-or-nothing?

None of these are microservice questions in the abstract; they are brokerage questions. A brokerage core that cannot answer them is not a microservice architecture — it is a distributed monolith.

## The honest trade-off

Microservices cost complexity. brokerPRIME pays that complexity deliberately, for resilience, elasticity and independent change — and it pays the orchestration cost that keeps the complexity contained.

The alternative — a monolith with a shared database — is simpler until the first incident, when recovery is guesswork and a report query locks the order book.

## Sources

- Original article: [Anatomy of a Resilient, Self-healing, and Elastic Architecture](https://www.linkedin.com/pulse/anatomy-resilient-self-healing-elastic-architecture-hamid-jahanzad) — Hamid Jahanzad, November 21, 2017
- Product documentation: [brokerPRIME — a resilient, self-healing, elastic brokerage platform](/products/capital-markets/brokerprime)
- Related: [Events and Aggregates Beat Data](/blog/events-and-aggregates-over-data-and-relations)
- Related: [CQRS and Event Sourcing in Practice](/blog/cqrs-and-event-sourcing-in-practice)
- Related: [Self-Healing Brokerage Architecture](/blog/self-healing-brokerage-architecture)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
- Trade8 website: [trade8.dev](https://trade8.dev/)
- Trade8 source on GitHub: [github.com/Trade8-dev/trade8](https://github.com/Trade8-dev/trade8)
