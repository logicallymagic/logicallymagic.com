---
title: 'Learning the Limit Order Price'
slug: learning-the-limit-order-price
date: 2016-11-30
authors: [logicallymagic]
tags: [sorprime, capital-markets, ai, trading]
image: /img/blog/learning-the-limit-order-price.jpg
description: 'Immediacy versus price is the central decision in routing. Given remaining inventory and remaining time, the router learns how far from the midpoint to price each limit order.'
---

![Learning the Limit Order Price](/img/blog/learning-the-limit-order-price.jpg)

When a smart order router works a large order, it faces the same question repeatedly: **where in the book should this limit order be priced?**

Not whether to trade, not which direction to bet — just where to place a limit order to get the best execution given how much time and inventory is left. It is a narrow, measurable, highly repetitive decision — and that is precisely why it suits machine learning.

<!-- truncate -->

## The trade-off at the heart of it

Every limit order makes a trade-off between two things the firm wants at once:

- **Immediacy** — how likely the order is to fill soon.
- **Price** — how well the order fills if it does.

Pricing close to the midpoint gets filled quickly but on worse terms. Pricing deep in the book gets a better price but may just sit there while the horizon runs out.

The router's job is to choose the point on that curve. Rules such as "if the spread is wide, skew toward the midpoint" are one attempt; a model learned from historical outcomes is another.

## The two inputs that dominate

Because the decision is a trade-off between immediacy and price, the main inputs to the learning function are:

- **Number of shares remaining** — the inventory still to be done.
- **Time remaining** — the horizon within which to do it.

Those two variables define the urgency of the order, and urgency is what moves the optimal price along the curve.

Several other inputs have a positive impact on performance:

- **Bid-ask price spread.** A wide spread offers more room to improve on the midpoint.
- **Bid-ask volume imbalance.** Where the queue is thick tells you who is waiting.
- **Immediate market order cost.** The alternative to working the limit order is crossing the spread, and its cost bounds the decision.

## Per-stock numerical detail

The unexpected finding when you go through the process is this: even though the overall pattern is generally the same for all stocks, the **numerical details turn out to be different per stock**.

Using what is learned from one stock — how far from the bid-ask midpoint the limit order should be priced — and applying it to a different stock will not be optimal. Each instrument has its own liquidity profile, tick size, spread behaviour, and participants.

So the model has to estimate those numerical details per instrument. That is less about discovering a novel strategy than about consistency: finding the optimum for each stock, over and over, in conditions that change.

## Three regimes

The learned decision reduces to three over-simplified cases:

| Time left | Action |
|---|---|
| **Lots of time left** | Be patient and wait for the other side to come to us — a limit order deep in the book. |
| **Little time left** | Be aggressive — a limit order close to the bid-ask midpoint. |
| **No time left** | Turn the limit order into a market order. |

The over-simplification is deliberate. The regimes are easy to describe; what a model adds is the exact price inside each regime, for each stock, at each level of remaining inventory and time.

## Why a learned curve beats a static rule

A static rule encodes one human's summary of the data. When the market moves, the rule does not. The learned curve responds to the spread, the imbalance and the cost of immediacy, and it can be re-estimated as the data changes.

Two practical consequences follow:

**Performance is measured, not asserted.** Expected cost is benchmarked against TWAP, VWAP, and arrival price. If the model does not improve those, it is not working.

**The model is not the whole system.** Pre-trade risk stays synchronous; the risk limits are enforced in the hot path, and the model never overrides them. The model selects a price inside the limits the firm has committed to.

## What it is not

A model that prices limit orders better is not a profit engine. The objective in routing is to **minimize cost**, not to predict profitable trades. My own experience is that making profitable trades with machine learning is harder than it sounds — possible, but harder — and the short-term strategies that do work bring infrastructure costs that can cancel the gain.

That distinction is what keeps an execution model honest: the benchmark is execution quality, not P&L on a directional view.

## Sources

- Original article: [Machine Learning Smart Order Router](https://www.linkedin.com/pulse/ai-smart-order-routing-over-blockchain-hamid-jahanzad-1) — Hamid Jahanzad, November 16, 2016
- Product documentation: [sorPRIME — machine learning smart order router](/products/ai/sorprime)
- Related: [Machine Learning Smart Order Routing](/blog/machine-learning-smart-order-routing)
- Related: [ML for Cost, Not Alpha](/blog/machine-learning-for-cost-not-alpha)
- Smart order routing vertical: [exchange8.dev/docs/products/sor](https://exchange8.dev/docs/products/sor/)
- SOR source on GitHub: [github.com/Exchange8-dev/exchange8-sor](https://github.com/Exchange8-dev/exchange8-sor)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
