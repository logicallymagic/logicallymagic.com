---
title: '40 Billion Market Data Messages a Day'
slug: designing-for-forty-billion-market-data-messages
date: 2020-02-22
authors: [logicallymagic]
tags: [traderprime, capital-markets, market-data, trading]
image: /img/blog/designing-for-forty-billion-market-data-messages.jpg
description: 'NYSE and NASDAQ alone generate over 40 billion messages per trading hour — six terabytes per hour. What it takes to process that in sub-microsecond latency is the foundation of MegaDT.'
---

![40 Billion Market Data Messages a Day](/img/blog/designing-for-forty-billion-market-data-messages.jpg)

**traderPRIME** is a suite of products providing a cross-asset trading platform and execution management system designed with an engaging GUI and a super-fast API for both human and algorithmic trading.

It runs on all currently available operating systems (Apple/iOS, Windows, Linux, Android) and hardware architectures (Intel/ARM, 64-bit/32-bit) — and its data layer starts from a number that is hard to take in.

<!-- truncate -->

## The number

A market data processing system that can handle high data volumes at ultra-low latency is critical to trading. Such systems play an essential role in algorithmic trading, risk analysis, market surveillance and many other related areas.

NYSE and NASDAQ alone generate **over 40,000,000,000 messages per trading hour** — about **6 TB per hour**.

To process such a high volume of data in sub-microseconds requires very unique development practices and architecture. That is the foundation of **MegaDT**.

## What "40 billion messages an hour" implies

Six terabytes per hour is about 1.7 GB per second at the peak — and that is the *average*. Opens, closes, index rebalances and news events produce bursts far above it.

A system that processes that stream has to answer several questions at once:

**How does the data arrive?** A stream of individual messages from exchange feeds — incremental order-book updates, trade reports, statistics — each small, each ordered, each with a sequence number.

**What must happen to each message?** Decode, validate, update the instrument's book, evaluate any derived state (P&L, risk, indicators), and hand it to the consumers that subscribed.

**What latency is acceptable?** For a trading system, sub-microseconds at the processing layers. Not "fast enough to display" — fast enough that a decision made on the data can beat the market.

**What is the failure mode?** A dropped message is a gap in the book. The system must detect gaps — sequence numbers exist for that — and recover from snapshots without losing consistency.

## Why ordinary software patterns do not get there

The techniques that make a typical application manageable are the ones that make a market data pipeline slow:

- **Allocation per message.** Every object created on the hot path is a cache miss and a garbage-collection pause waiting to happen.
- **Locks and shared state.** Contention between consumers destroys latency and makes it unpredictable.
- **Copying payloads.** The data is large; every redundant copy costs bandwidth and time.
- **Generic serialization.** Format negotiation and reflection on every message cannot fit a sub-microsecond budget.

What replaces them is a different set of disciplines: pre-allocated buffers, lock-free handoff between stages, zero-copy views over message memory, and wire formats that can be decoded in a few instructions.

## A pipeline, not a program

The natural shape of a high-throughput data system is a **pipeline of stages**, each running on its own core or thread, connected by lock-free queues:

1. **Feed handlers** read from each venue's protocol and normalise the message.
2. **Book builders** maintain the order book per instrument and detect sequence gaps.
3. **Derived-state engines** compute indicators, P&L, and risk metrics from the book and the trades.
4. **Distribution** hands the updates to consumers: the GUI, the algorithmic APIs, the risk system.

Stages are independent; each has a bounded queue; backpressure propagates upstream rather than growing memory without limit.

## From data to decisions

Processing messages is half the story. The other half is making the result **available for action**:

- **The GUI** receives live updates, so a human trader sees the market as it is.
- **The API** receives the same updates, in C++, C#, Rust, JAVA, Python, R, JAVA Scripts, VB and Shell scripts, so an algorithm sees the same market.
- **Risk and analytics** see the same numbers, so P&L and limits are computed from one version of the truth.

A consolidated market data layer feeding both traders and risk keeps the picture consistent: the P&L a trader sees is the P&L risk sees.

## The GUI is part of the data system

The graphical user interface has been especially designed for trading where screen real estate matters. It allows the application to take over window-management toolbars, grips, headers, buttons and areas that would otherwise be wasted — and makes rearranging many windows as easy as the click of a button.

That is not cosmetic. With dozens of instruments on a screen, the cost of not seeing a number in time is the same as the cost of not receiving it.

## The rest of the suite

traderPRIME's data layer is one part of a suite:

- **MegaDT** — the market data processing system described here.
- **MegaEX** — a native Excel plugin providing real-time market data and execution in Excel.
- **MegaAI** — machine learning algorithms usable as native Excel functions.
- **The GUI** — the trading workspace for humans.

And traderPRIME sits in the PRIME suite alongside exchangePRIME, brokerPRIME, sorPRIME and the rest — the same ultra-low-latency, correctness-first engineering applied to every stage of the trade lifecycle.

## Sources

- Original article: [AI-Assisted Ultra-Low-Latency Cross-Asset Trading Platform](https://www.linkedin.com/pulse/traderprime-ai-assisted-ultra-low-latency-cross-asset-hamid-jahanzad) — Hamid Jahanzad, February 22, 2020
- Product documentation: [traderPRIME — AI-assisted ultra-low-latency cross-asset trading](/products/capital-markets/traderprime)
- Related: [Building a Cross-Asset EMS for Humans and Algorithms](/blog/building-a-cross-asset-ems-for-humans-and-algorithms)
- Related: [Ultra-Low-Latency Cross-Asset APIs](/blog/ultra-low-latency-cross-asset-apis)
- Trade8 website: [trade8.dev](https://trade8.dev/)
- Trade8 source on GitHub: [github.com/Trade8-dev/trade8](https://github.com/Trade8-dev/trade8)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
