---
title: 'Where Machine Learning Actually Improves Execution'
slug: where-machine-learning-improves-execution
date: 2024-11-19
authors: [logicallymagic]
tags: [sorprime, ai, capital-markets, trading]
image: /img/blog/where-machine-learning-improves-execution.jpg
description: 'Machine learning earns its place in execution where it answers a question the business already pays to answer badly. Best execution and dark-pool liquidity prediction are two such questions.'
---

![Where Machine Learning Actually Improves Execution](/img/blog/where-machine-learning-improves-execution.jpg)

Machine learning has been applied to trading for decades, and much of that work has been more interesting than useful. The projects that pay off share a property: they answer a question the business is *already paying to answer badly* — and they answer it measurably better.

Smart order routing is one of those problems.

<!-- truncate -->

## What a smart order router does

A smart order router (SOR) decides how to execute an order across available venues. Given a buy order, it chooses which venues to send portions to, in what size, and in what order — balancing price, likelihood of fill, market impact, and risk.

Traditional routers encode this as **predefined business rules**: if the primary venue's spread is wider than the alternative's by more than X, route to the alternative; if the order is larger than Y, slice it. Rules are transparent and easy to reason about. They are also static — they do not learn from what happened last week or from how a particular stock behaves.

## Where ML earns its place

Machine learning improves a router where the relationship between inputs and outcomes is complex, changes over time, and is measurable after the fact. That describes two parts of the execution problem especially well.

### Best execution

Best execution is a regulatory duty — MiFID II, SEC Rule 603, and CIRO obligations all require demonstrable best execution — and a real differentiator. Clients can see the quality of their fills.

ML optimizes the numerical details per instrument: queue position, spread capture, and venue-specific behaviour. These are small per-trade improvements, but they compound into measurable annual basis-point gains. An institution that routes better than its peers has something concrete to show clients.

### Dark pool liquidity prediction

Dark pools are where a lot of liquidity — and a lot of alpha — can hide. The problem is that their order books are not visible. A router that sends an order to a dark pool without any idea of what is there is fishing blindly.

Machine learning models can predict the **distribution of liquidity** in dark pools from historical data and market conditions. That lets a router reason about where liquidity is likely to be, rather than only where it is certainly absent.

## Why rules alone fall short

A rule-based router can express "if the spread is wider than X, go elsewhere." It struggles with "for this instrument, at this time of day, after this kind of news event, where is the expected fill most favourable?"

Those questions have answers — empirical, noisy, time-varying answers — and they are exactly what statistical models are good at. The rule encodes a human's summary of the data. The model uses the data itself.

## The mechanics of routing

To see where a model helps, it pays to understand what a router is actually deciding.

When an order arrives, the router has several levers:

- **Venue selection.** Which exchanges, dark pools, or internalisers to send to.
- **Slicing.** Whether to send the whole order or break it into child orders — and if so, at what size and pace.
- **Timing.** Whether to execute now, or work the order over time to limit market impact.
- **Order type.** What type to use — limit, market, post-only, midpoint — depending on the venue and the goal.

Traditional routing makes these decisions with rules and static tables. A model-based router makes them with a **cost function** learned from data: expected spread cost, expected market impact, probability of fill, and the cost of adverse selection.

The output is a routing decision for each child order, and the feedback loop is immediate — every execution produces outcome data that can be used to refine the model.

## What "best execution" actually means

Best execution is not simply "the lowest price." The regulatory obligation — MiFID II in Europe, SEC Rule 603 and the order protection rules in the US, CIRO requirements in Canada — is to obtain the best available outcome for the client, taking into account price, speed, likelihood of execution, size, and any other relevant factors.

That nuance matters for ML. A router optimising only for price might send an order to a venue that shows a great quote but fills poorly, or fills at an adverse price once the market moves. A model can incorporate probability of fill and expected price drift, which is what actually determines the client's outcome.

The measurement problem is real: how do you know whether a fill was good? The industry uses **transaction cost analysis (TCA)** — comparing executions against benchmarks such as the arrival price, VWAP, or a simulated implementation shortfall. ML improves the router when the objective is defined in terms of those benchmarks rather than a single proxy.

## Dark pools: the problem of invisible liquidity

Dark pools do not display orders. A router sending to a dark pool has no order book to consult, so the classical approach is to send small orders and hope to be filled.

That makes dark pools a natural ML problem. Historical data — which venues actually filled, at what sizes, at what times — contains signal about where liquidity is likely to be. A model can predict the **distribution of liquidity** in a pool conditional on the instrument, the time of day, recent market conditions, and the order's characteristics.

There is a second dimension to routing to dark pools: **information leakage**. Sending a large order to a pool that does not have liquidity can signal intent and move the market. A model that estimates fill probability helps avoid the venues where the order would be exposed without a corresponding benefit.

## Risk stays in the loop

An aggressive optimization that ignores risk limits is a compliance incident waiting to happen. Routing decisions must respect risk constraints **before** they hit the wire.

That is a design principle rather than a modelling detail. The ML model proposes; the risk layer enforces. An improvement in expected fill quality is valuable only if it operates inside the limits the institution has committed to.

The same applies to regulatory constraints — limits, restricted lists, and client instructions — which are enforced in the same hot path. The model improves the routing decision; it does not get to override the rules the institution operates under.

## Model risk and explainability

ML in execution also has to satisfy model-risk expectations. Regulators and internal risk functions want to know:

- What is the model's objective function, and does it align with best-execution obligations?
- How is performance measured, and against what benchmark?
- What happens when the model is wrong — are there guardrails and fallbacks?
- Can a routing decision be explained after the fact?

A router that can only say "the model chose venue X" is hard to defend. One that records the inputs, the predicted costs, and the selected venue — and allows the decision to be replayed — is auditable.

## What to expect — and not expect

It is worth being realistic about the gains.

**Expect compounding improvement.** Small per-trade optimizations accumulate. The annual figure can be meaningful even when each individual decision is only marginally better.

**Expect measurement to matter.** An ML system that cannot show whether it is helping is not useful. Best-execution reporting and before-and-after metrics are part of the product, not an afterthought.

**Do not expect a crystal ball.** The model is predicting distributions, not certainties. It improves odds; it does not remove risk.

**Expect the model to change.** Market structure evolves: new venues, new rules, new participants. A model trained on last year's data needs to be retrained and validated as the environment changes. That is an ongoing operational requirement, not a one-time build.

## What data a router learns from

The feedback data that makes ML useful in execution is:

- **Own execution history** — every child order, the venue it went to, the fill price, the time, the quantity.
- **Market data** — quotes, trades, and book depth at the time of routing.
- **Venue characteristics** — fill rates, latency, and behaviour patterns by instrument and time of day.
- **Benchmarks** — arrival price, VWAP, and other TCA measures for each parent order.

The last is what closes the loop: the router learns which decisions produced good outcomes against the benchmark that matters.

## How sorPRIME applies it

**sorPRIME** (SOR′) is logically MAGIC's smart order router. It combines predefined business rules with machine learning to find the best way to execute a trade — best execution, dark pool liquidity prediction, and risk management. It is a flexible, highly extensible, ultra-low-latency platform designed for the varied trading needs of execution venues, sell-side, and buy-side firms.

Its focus areas map directly to the two questions above:

- **Best execution** — using machine learning to optimize the numerical details per stock.
- **Handling of dark pools** — using machine learning to predict the distribution of liquidity in the pool.

Risk management stays in the loop: routing decisions respect risk limits before they hit the wire.

## The broader principle

The same principle applies across logically MAGIC's AI products: machine learning is applied where it measurably improves outcomes.

- **iReal.Ai** predicts real-estate market movement for realtors, brokerages, and lenders.
- **Open Banking AI Data Access Platform** turns raw data feeds into affordability scores, cash-flow analytics, and recommendations.
- **AI Golf Coach** reconstructs a golf swing from three sensors with inverse kinematics and a recurrent neural network.

In each case, the model answers a question the user is already asking — and the value is measured in the answer.

## Sources

- sorPRIME documentation: [sorPRIME — machine learning smart order router](/products/ai/sorprime)
- Trade8 documentation: [Trade8 — professional trading](/products/sentin8-platform/trade8)
- traderPRIME documentation: [traderPRIME — AI-assisted ultra-low-latency cross-asset trading](/products/capital-markets/traderprime)
- Trade8 website: [trade8.dev](https://trade8.dev/)
- Trade8 source on GitHub: [github.com/Trade8-dev/trade8](https://github.com/Trade8-dev/trade8)
- Smart order routing vertical: [exchange8.dev/docs/products/sor](https://exchange8.dev/docs/products/sor/)
- SOR source on GitHub: [github.com/Exchange8-dev/exchange8-sor](https://github.com/Exchange8-dev/exchange8-sor)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
