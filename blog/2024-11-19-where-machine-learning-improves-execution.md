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

## Risk stays in the loop

An aggressive optimization that ignores risk limits is a compliance incident waiting to happen. Routing decisions must respect risk constraints **before** they hit the wire.

That is a design principle rather than a modelling detail. The ML model proposes; the risk layer enforces. An improvement in expected fill quality is valuable only if it operates inside the limits the institution has committed to.

## What to expect — and not expect

It is worth being realistic about the gains.

**Expect compounding improvement.** Small per-trade optimizations accumulate. The annual figure can be meaningful even when each individual decision is only marginally better.

**Expect measurement to matter.** An ML system that cannot show whether it is helping is not useful. Best-execution reporting and before-and-after metrics are part of the product, not an afterthought.

**Do not expect a crystal ball.** The model is predicting distributions, not certainties. It improves odds; it does not remove risk.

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
