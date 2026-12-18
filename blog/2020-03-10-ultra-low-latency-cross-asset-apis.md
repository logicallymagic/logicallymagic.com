---
title: 'Ultra-Low-Latency Cross-Asset APIs'
slug: ultra-low-latency-cross-asset-apis
date: 2020-03-10
authors: [logicallymagic]
tags: [traderprime, capital-markets, trading, api]
image: /img/blog/ultra-low-latency-cross-asset-apis.jpg
description: 'traderPRIME serves human traders and algorithms with the same platform: a super-fast API in the languages quants use, on every OS and architecture, with one cross-asset view of the book.'
---

![Ultra-Low-Latency Cross-Asset APIs](/img/blog/ultra-low-latency-cross-asset-apis.jpg)

**traderPRIME** is a suite of products providing a cross-asset trading platform and execution management system designed with an engaging GUI and a super-fast API for both human and algorithmic trading.

That sentence is doing more work than it looks. Serving a human at a screen and an algorithm at a socket, in the same platform, is an architecture decision made at the beginning and enforced ever since.

<!-- truncate -->

## Two users, one platform

Most trading systems are good for one audience and hostile to the other.

The human trader needs a workspace that consolidates positions and risk, order entry that is fast but not error-prone, live P&L, and risk information before the order goes out. The algorithm — or the quant who maintains it — needs a fast, stable API that can be called from code, predictable latency, and programmatic access to order state, market data, and risk.

traderPRIME's distinguishing claim is that **the same platform serves the desk and the algorithm** — with a fast API rather than a separate algorithmic add-on.

## The API surface

The API is provided in the languages quants actually use:

- **C++ and C#**
- **Rust**
- **JAVA**
- **Python and R**
- **JAVA Scripts, VB and Shell scripts**

It runs on all currently available operating systems — **Apple/iOS, Windows, Linux and Android** — and hardware architectures — **Intel/ARM, 64-bit/32-bit**.

That breadth is a usability decision with a performance consequence. A quant who prototypes in Python and moves a strategy to C++ should not rewrite against a different system in each language. One API, many bindings.

## Why latency is a design property, not a benchmark

"Ultra-low latency" describes a system's shape as much as its speed. A platform that can genuinely serve algorithmic trading has to make choices that are visible all the way up the stack:

- **Deterministic processing paths.** Predictable timing matters as much as average speed.
- **Minimal allocation on the hot path.** No garbage-collection pauses in the middle of a burst.
- **Market data at sub-microsecond processing latency.** MegaDT processes the feed from the venues at that budget.
- **Asynchronous event delivery.** Subscribers receive updates without polling.

These choices are made once and inherited by every feature. A synchronous, allocation-heavy implementation cannot be "optimised later" into a low-latency one.

## Cross-asset in the API, not only the GUI

Cross-asset support means the API and the workspace both reason about positions across instrument classes. A desk stops maintaining one terminal per market and one reconciliation process per terminal.

For the algorithm, that means one connection and one order model for every asset class — the same lifecycle events, the same risk checks, the same status reporting. For the human, it means a consolidated book with live P&L.

## What an algorithmic client actually needs

Beyond raw speed, an API for trading has requirements that general-purpose APIs do not:

**Order and execution semantics.** Precise, documented semantics for what an order acknowledgement means, what a fill looks like, and how order state changes are reported. Ambiguity is a source of bugs in automated strategies.

**Pre-trade risk in the hot path.** Limits are enforced before the order leaves the building. The API can propose; the risk layer enforces.

**Consistent time and sequence.** Events are ordered and timestamped, so a strategy can reconstruct exactly what it saw and when.

**Reliable state recovery.** A reconnect after a network failure must yield a consistent picture of orders and positions.

## The rest of the suite

traderPRIME's API is one part of a stack designed to interlock:

| Component | Role |
|---|---|
| **The GUI** | A trading workspace designed for screen real estate, with window management that reclaims toolbars and headers |
| **MegaDT** | Market data processing — 40 billion messages an hour from the major venues |
| **MegaEX** | Native Excel plugin — real-time data and execution from Excel |
| **MegaAI** | Machine learning as native Excel functions |
| **exchangePRIME / brokerPRIME / sorPRIME** | The venue, the brokerage platform, and the smart order router alongside the EMS |

## The honest requirement

A cross-asset EMS is judged on correctness first and speed second — and speed is required because correctness without timeliness is not trading.

The API breadth and the OS coverage are not decoration; they determine whether a quant's strategy ships from research to production without translation, and whether the same platform can serve the desk next to it.

## Sources

- Original article: [AI-Assisted Ultra-Low-Latency Cross-Asset Trading Platform](https://www.linkedin.com/pulse/traderprime-ai-assisted-ultra-low-latency-cross-asset-hamid-jahanzad) — Hamid Jahanzad, February 22, 2020
- Product documentation: [traderPRIME — AI-assisted ultra-low-latency cross-asset trading](/products/capital-markets/traderprime)
- Related: [Building a Cross-Asset EMS for Humans and Algorithms](/blog/building-a-cross-asset-ems-for-humans-and-algorithms)
- Related: [40 Billion Market Data Messages a Day](/blog/designing-for-forty-billion-market-data-messages)
- Trade8 website: [trade8.dev](https://trade8.dev/)
- Trade8 source on GitHub: [github.com/Trade8-dev/trade8](https://github.com/Trade8-dev/trade8)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
