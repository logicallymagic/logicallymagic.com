---
title: 'Anatomy of a Hybrid Securities Exchange'
slug: anatomy-of-a-hybrid-securities-exchange
date: 2017-03-13
authors: [logicallymagic]
tags: [exchange, capital-markets, matching, trading]
image: /img/blog/anatomy-of-a-hybrid-securities-exchange.jpg
description: 'exchangePRIME blends the traditional securities trading lifecycle with a distributed asset exchange: one platform for Exchange, ECN, MTF and ATS, with a blockchain translation layer for multi-asset settlement.'
---

![Anatomy of a Hybrid Securities Exchange](/img/blog/anatomy-of-a-hybrid-securities-exchange.jpg)

It is exciting to finally see the vision for a hybrid trading ecosystem — combining securities trading and machine learning — turn to reality: a trading environment that blends the traditional trading lifecycle and a distributed, decentralized asset exchange.

**exchangePRIME** is the platform behind that vision.

<!-- truncate -->

## What exchangePRIME is

exchangePRIME is a highly-optimized and ultra-low-latency **hybrid securities exchange platform**. It can act as:

- an **Exchange**,
- an **ECN**,
- an **MTF** (Europe), or
- an **ATS** (Canada).

It is designed to be operated by any investment firm or market operator — brokers, market makers, investment banks, stock exchanges — that brings together multiple third-party buying and selling interests in financial instruments.

The platform is built on rule-based, distributed and fault-tolerant technology, enabling it to be highly reliable, scalable and flexible. It also provides **sub-microsecond connectivity** for HFT and algorithmic trading firms.

## Why "hybrid"?

The word "hybrid" is doing specific work here. A conventional venue is one instrument of the traditional lifecycle: order entry, matching, market data, clearing. A distributed asset exchange is a ledger and a settlement network.

The hybrid platform blends both roles:

- **Traditional market structure** — the order book, price-time priority, order types, auctions and circuit breakers that participants expect.
- **Distributed assets** — instruments whose ownership is recorded on a blockchain, with transfer and proof built into the lifecycle rather than reconciled after the fact.
- **Machine learning in execution** — smart order routing that treats the venue as one destination among many.

The result is a trading environment where the settlement story is part of the product, not a project.

## The rules, without code forks

A venue must adapt to its regulatory model. That is why the core is **rule-based**: listing new instruments and adjusting market models is configuration and rules, not a fork of the codebase.

The same property lets the platform map to different regulatory models — Exchange, ECN, MTF, ATS — from one product, which is what makes the hybrid model practical for an operator facing more than one jurisdiction.

## Latency is part of market structure

Sub-microsecond connectivity is not a marketing number. It determines which participants can connect and which order types are meaningful: when a venue is measurable in microseconds, market makers and algorithmic participants can quote and hedge in ways that a millisecond venue cannot support.

That is why the platform's distribution and fault tolerance are part of the same story: a venue that goes down for minutes loses both reputation and flow. **Fault tolerance is a commercial promise**, and the architecture is what makes the promise credible.

## The other pieces of the ecosystem

A hybrid exchange does not stand alone. It depends on a set of products that share the same philosophy:

- **sorPRIME (SOR′)** — a smart order router that finds the best way to execute a trade using predefined business rules and AI, with best execution and dark pool liquidity prediction.
- **securitiesPRIME** — a blockchain-based securities services platform designed to clear trades nearly instantly.
- **chainPRIME** — the multi-asset blockchain translation layer that provides that blockchain infrastructure.
- **brokerPRIME** and **traderPRIME** — cross-asset trading and execution management for the desks that connect to the venue.
- **authPRIME** — the OAuth 2.0 / OpenID Connect authorization server that secures all of the above.

Each of these deserves its own article; the point here is that they were designed to interlock.

## The authentication layer, in passing

Authentication and authorization within each product is provided by **authPRIME**, an OAuth 2.0 (RFC 6749) authorization server supporting OpenID Connect Core 1.0 (authorization code, implicit and hybrid flows, UserInfo, signed and encrypted ID tokens, request objects, pairwise subject identifiers, offline access / refresh token grant, client credentials grant, client authentication including `client_secret_jwt` and `private_key_jwt`) and a long list of companion standards: OIDC Discovery, Dynamic Client Registration, OAuth 2.0 Form Post Response Mode, PKCE (RFC 7636), token revocation (RFC 7009), token introspection (RFC 7662), OAuth 2.0 for Native Apps (RFC 8252), and the OIDC session-management and logout drafts.

That is a lot of standard for a trading platform — and it is the right place to put it. The venue authenticates participants; the participants' systems authenticate to each other.

## What the hybrid model asks of an operator

Operating a hybrid venue is not the same job as operating a traditional one:

1. **One codebase, several regulatory models** — the rule-based core must express Exchange, ECN, MTF and ATS behaviour without branching into separate products.
2. **Settlement as part of trading** — the blockchain layer is part of the venue's promise, not an afterthought.
3. **Machine learning that respects the market** — routing improves execution but risk limits stay in the hot path.
4. **Security that does not slow the order path** — FAPI-grade identity, without compromising the sub-microsecond budget.

## Sources

- Original article: [An Advanced Hybrid Securities Exchange](https://www.linkedin.com/pulse/advanced-hybrid-securities-exchange-hamid-jahanzad) — Hamid Jahanzad, March 13, 2017
- Product documentation: [exchangePRIME — an advanced hybrid securities exchange](/products/capital-markets/exchangeprime)
- Related: [chainPRIME: Multi-Asset Translation Layer](/blog/chainprime-multi-asset-translation-layer)
- Related: [securitiesPRIME: Clearing in Near Real Time](/blog/securitiesprime-instant-clearing)
- Related: [Anatomy of a Matching Engine](/blog/anatomy-of-a-matching-engine)
- Exchange8 website: [exchange8.dev](https://exchange8.dev/)
- Exchange8 source on GitHub: [github.com/Exchange8-dev/exchange8](https://github.com/Exchange8-dev/exchange8)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
