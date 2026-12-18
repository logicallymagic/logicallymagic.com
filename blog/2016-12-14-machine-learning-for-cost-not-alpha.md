---
title: 'ML for Cost, Not Alpha'
slug: machine-learning-for-cost-not-alpha
date: 2016-12-14
authors: [logicallymagic]
tags: [sorprime, capital-markets, ai, trading]
image: /img/blog/machine-learning-for-cost-not-alpha.jpg
description: 'Trading is not a novel-idea competition. It is a consistency competition. Machine learning earns its place in routing because it repeatedly finds the optimum path — not because it predicts a profitable direction.'
---

![ML for Cost, Not Alpha](/img/blog/machine-learning-for-cost-not-alpha.jpg)

Most conversations about machine learning in trading start from the wrong question: "can the model make money?"

The more useful question for an execution system is narrower: **can the model reduce the cost of doing what the firm already intends to do?**

<!-- truncate -->

## Minimize cost, not maximize profit

When attending meetups and conferences and giving demos on our own implementation of hybrid cross-asset blockchain trading and exchange platforms, one question comes up repeatedly: about the possibility of making money from machine learning.

My own experience is that it is indeed much harder to make profitable trades using machine learning techniques — though by no means impossible. Very-short-term trading for such systems is a good example. There are many success stories for:

- **Momentum trading**, where the trade's lifespan is in milliseconds.
- **Mean-reversion trading**, with a lifecycle of a few seconds.

But beware of the cost associated with the required infrastructure. Sub-millisecond strategies demand dedicated networks, co-location, and engineering that can swallow the edge.

What we do expect from machine learning in a smart order router is something different and more measurable: the single limit order price that maximizes performance against TWAP and VWAP for each stock.

## Why cost is the right objective

Cost is a good objective for three reasons.

**It is bounded and measurable.** Execution quality has accepted benchmarks — arrival price, VWAP, TWAP, implementation shortfall. You can tell whether a change helped.

**It compounds.** Routing improvements are small per trade and large over a year. A basis point saved on every order is a line item on the P&L that nobody has to be persuaded about.

**It is honest.** A model that reduces cost has a clear counterfactual: the same orders routed by the previous method. There is no need to explain a lucky week.

## What the model learns in a router

The router's learning problem is a trade-off between **immediacy and price**. The main inputs are the number of shares remaining and the time remaining; the spread, the bid-ask volume imbalance, and the immediate market order cost improve performance further.

By reviewing and learning from historical data on remaining inventory against remaining time for each stock, the system generates optimum numerical details — how far from the bid-ask midpoint to price the limit order.

The overall pattern is the same for all stocks; **the numerical details are different per stock**. That is the part a rule cannot carry and a model can.

## What machine learning is — and is not

A few practical conclusions from building these systems:

- **Machine learning is not about finding a novel idea.** It is about consistently finding the optimum paths.
- **Machine learning alone is not the answer.** All sorts of fine-tuning and engineering are also required to obtain the best results.
- **Machine learning in a domain such as trading will always require human interaction.**

The third point is not a disclaimer; it is a design requirement. Model risk, explainability and supervision are part of an execution system for the same reason that pre-trade risk is: the model proposes, the system enforces.

## Risk stays in the loop

There is no machine learning in the risk layer, for now — and that is deliberate. Routing decisions respect risk limits before they hit the wire. An aggressive optimization that ignores limits is a compliance incident waiting to happen, and the fix is architectural: the model operates inside limits the institution has committed to.

## The honest summary

Machine learning applied to execution is a cost-reduction technology. It does not need to predict the market to be valuable; it needs to find the optimum path consistently, per instrument, inside the rules. And the short-term trading stories that do make money come with infrastructure costs that should be counted before they are celebrated.

## Sources

- Original article: [Machine Learning Smart Order Router](https://www.linkedin.com/pulse/ai-smart-order-routing-over-blockchain-hamid-jahanzad-1) — Hamid Jahanzad, November 16, 2016
- Product documentation: [sorPRIME — machine learning smart order router](/products/ai/sorprime)
- Related: [Machine Learning Smart Order Routing](/blog/machine-learning-smart-order-routing)
- Related: [Learning the Limit Order Price](/blog/learning-the-limit-order-price)
- Related: [Where Machine Learning Actually Improves Execution](/blog/where-machine-learning-improves-execution)
- Smart order routing vertical: [exchange8.dev/docs/products/sor](https://exchange8.dev/docs/products/sor/)
- SOR source on GitHub: [github.com/Exchange8-dev/exchange8-sor](https://github.com/Exchange8-dev/exchange8-sor)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
