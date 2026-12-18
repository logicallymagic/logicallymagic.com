---
title: 'Anatomy of a Matching Engine'
slug: anatomy-of-a-matching-engine
date: 2023-11-21
authors: [logicallymagic]
tags: [exchange8, capital-markets, matching-engine, trading]
image: /img/blog/anatomy-of-a-matching-engine.jpg
description: 'How a matching engine works — order books, price-time priority, deterministic semantics, and the protocols that connect institutional traders to a venue.'
---

![Anatomy of a Matching Engine](/img/blog/anatomy-of-a-matching-engine.jpg)

A matching engine is the heart of any exchange. It is the piece of software that takes incoming buy and sell orders from thousands of participants and produces a stream of trades — fairly, quickly, and in a way that can be explained afterward. Everything else in a venue exists to feed it or to cope with its output.

<!-- truncate -->

## What a matching engine does

At its core, a matching engine maintains an **order book** for each tradable instrument: a list of resting buy orders (bids) and sell orders (asks). When a new order arrives, the engine checks whether it can trade against resting orders on the opposite side. If it can, it executes; if it cannot, the remainder rests in the book.

The rules for *which* resting order gets filled first are the market's priority rules. The most common is **price-time priority**: better-priced orders first, and among orders at the same price, the one that arrived first. A market operator may define variations, but price-time is the baseline that participants and regulators expect.

The engine's job is to apply those rules identically for every order. That uniformity is the entire basis of a fair market.

## Order types and how they behave

A matching engine supports a set of order types, and the differences between them are material to how the book behaves.

- **Market orders** execute immediately at the best available price. They provide liquidity-taking behaviour and guarantee a fill, but not a price.
- **Limit orders** specify a price. If the book cannot satisfy the limit, the order rests and provides liquidity. A limit order that crosses the spread executes at the resting price — the maker's price — not the taker's.
- **Immediate-or-cancel (IOC) orders** execute as much as possible immediately, and any unfilled remainder is cancelled rather than resting.
- **Fill-or-kill (FOK)** and **all-or-nothing** orders execute completely or not at all.
- **Stop orders** become market (or limit) orders when a trigger price is reached.
- **Post-only** orders are rejected if they would cross the spread, ensuring the order provides rather than takes liquidity.
- **Iceberg orders** expose only a visible quantity and replenish from a hidden reserve as the visible portion fills.

Each type is a rule for how an order interacts with the book — and the set of supported types is part of what distinguishes a venue's market model. Supporting a richer set lets participants express their intent precisely; supporting a smaller set keeps behaviour simple.

## How a trade is produced

Matching is conceptually simple, but the details matter:

1. **Validate.** Check the order against price limits, tick sizes, lot sizes, and any pre-trade risk or regulatory constraints.
2. **Match.** Compare against the opposite side of the book in priority order. A limit buy at 100.05 against a resting sell at 100.00 executes at 100.00 — the resting order's price — which is the convention that rewards liquidity provision.
3. **Update the book.** The matched quantities are removed from resting orders; any remaining quantity on the incoming order either rests (if it is a limit) or is cancelled (if it is IOC).
4. **Emit trades.** Each execution becomes a trade report, which feeds market data, post-trade clearing, and risk.
5. **Update state atomically.** The book, the trades, and the sequence number move together; an observer never sees a partially applied match.

That last property — atomicity — is why a matching engine is usually single-threaded per instrument. Parallelism is achieved by sharding instruments across cores, not by parallelising matching within one book.

## Circuit breakers, auctions, and market structure

A venue is not only a continuous order book. It also has market-structure features:

**Opening and closing auctions.** Many venues open and close with a call auction rather than continuous trading. The engine collects orders over a period, then crosses them at a single clearing price that maximises executable volume. The auction price and imbalance are published before the cross.

**Circuit breakers** and **volatility controls** pause trading when a price moves beyond a threshold. The engine must halt the instrument, notify participants, and resume according to the rules.

**Price bands and limits** reject orders priced outside a permitted range, protecting against erroneous orders.

Each of these is market-model configuration rather than a core matching function — but it has to be built into the engine's design, because it changes how the book is operated.

## The properties that matter

Three properties distinguish a venue-grade matching engine from a trading demo.

### Deterministic semantics

The same sequence of inputs must always produce the same outputs. Given the same orders, cancellations, and timestamps, the engine produces the same trades and the same book state.

Determinism is not a performance feature; it is a trust feature. A deterministic engine can be **replayed** exactly, which shortens incident investigations, satisfies regulators, and makes the promise of "fair, orderly markets" provable rather than asserted.

### Low latency

Institutional and algorithmic participants compete on speed. The engine must process orders in microseconds, and the surrounding stack — order entry, market data, risk checks — must not become the bottleneck. This is why exchange protocols are designed to be lean and why venue architecture is so often optimized in ways that look extreme from the outside.

### Correctness under load

Markets produce bursts: opens, closes, news events, index rebalances. The engine must remain correct when message rates spike. Correctness under load is a property of the design — how state is owned, how sequencing is enforced — not something that can be bolted on later.

## Sequencing: how the engine agrees on order

The single most important implementation detail in a matching engine is **sequencing** — how the engine establishes a total order over incoming messages.

A total order is what makes determinism possible: if every participant's messages are assigned a strict sequence, then replaying that sequence reproduces the exact book state. The techniques are well established:

- **Gateway sequencing** — each ingress gateway assigns sequence numbers to messages it receives.
- **Engine-level sequencing** — a single sequencer orders messages from all gateways before they reach the matching core.
- **Per-instrument sharding** — instruments are partitioned across independent engines, each with its own sequence, so the system scales while each book remains deterministic.

The design question is where the sequence is assigned and how it is communicated to participants. Market data messages carry sequence numbers so clients can detect gaps and request retransmission. Drop copy and trade reports carry the same sequence, so every participant can reconstruct the exact order of events.

## Connecting to the market

A matching engine does not operate in isolation. Participants connect through standardized protocols, and the vocabulary of those protocols is worth knowing.

**FIX** (Financial Information eXchange) is the long-standing industry protocol for exchanging trading messages between firms. It is widely supported, which makes it the natural way to reach institutional counterparts.

**OUCH** is a lower-latency protocol used widely for high-frequency order entry, particularly on North American venues. Supporting both means a venue can serve participants who need institutional standardisation and those who need the fastest possible path.

Order flow also flows both ways: executions must be reported back as market data, and the post-trade lifecycle — clearing, settlement, margining — must follow from the engine's output.

## Market data: the other side of the engine

Every trade and every book change produces market data, and how that data is distributed is as important as the matching itself.

A typical venue publishes:

- **Incremental order-book updates** — each add, amend, or delete to the book, with sequence numbers.
- **Trade reports** — executions, with price, quantity, and timestamp.
- **Snapshots** — periodic full pictures of the book, used to recover after a gap.
- **Statistics** — volume, open interest where relevant, imbalance during auctions.

Latency in market data matters because it is the same information every participant trades on; fairness requires that it be distributed consistently.

## Beyond the matching core

A real venue is more than a matcher. Around the engine sit:

- **Order entry and market data** — the protocols participants use.
- **Smart order routing** — choosing the best venue for an order when a participant's intent extends beyond one book.
- **Clearing and margin** — the post-trade machinery that makes a trade final and manages counterparty risk.
- **Regulatory rule packs** — the jurisdiction-specific rules (tick sizes, short-sale constraints, circuit breakers) that a venue must enforce.

Each of these is a place where a venue can either be built from scratch or inherited from a platform.

## How Exchange8 and exchangePRIME approach it

logically MAGIC has two products in this space with different centres of gravity.

**Exchange8**, the capital markets vertical of the Sentin8 platform, is a deterministic matching engine with FIX/OUCH access, smart order routing, clearing, margin, and multi-jurisdiction regulation. Its pitch is determinism and composition: replayable, auditable behaviour, institutional connectivity using the tools clients already run, and per-jurisdiction rule packs instead of code forks. It inherits Sentin8's identity and audit plane.

**exchangePRIME** is the long-standing PRIME-suite platform: a highly-optimized, ultra-low-latency hybrid securities exchange that can operate as an Exchange, an ECN, an MTF in Europe, or an ATS in Canada, with sub-microsecond connectivity for HFT and algorithmic trading.

The two share a philosophy: a venue should be provably fair, fast enough for the participants it attracts, and flexible enough to operate under more than one regulatory regime without being rewritten for each.

## The bottom line

A matching engine is a small piece of software with an outsized responsibility. It decides who trades with whom, at what price, and in what order — and it has to do so identically for every participant, every time. Determinism, latency, and correctness under load are not optional features; they are what make an engine an exchange.

## Sources

- Exchange8 documentation: [Exchange8 — capital markets & matching engine](/products/sentin8-platform/exchange8)
- exchangePRIME documentation: [exchangePRIME — an advanced hybrid securities exchange](/products/capital-markets/exchangeprime)
- Sentin8 platform documentation: [Sentin8 — the post-quantum platform](/products/sentin8-platform/sentin8)
- Sentin8 platform: [sentin8.dev](https://sentin8.dev/)
- Platform source on GitHub: [github.com/Sentin8/sentin8](https://github.com/Sentin8/sentin8)
- Exchange8 website: [exchange8.dev](https://exchange8.dev/)
- Exchange8 source on GitHub: [github.com/Exchange8-dev/exchange8](https://github.com/Exchange8-dev/exchange8)
