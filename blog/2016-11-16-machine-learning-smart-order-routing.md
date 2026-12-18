---
title: 'Machine Learning Smart Order Routing'
slug: machine-learning-smart-order-routing
date: 2016-11-16
authors: [logicallymagic]
tags: [sorprime, capital-markets, ai, trading]
image: /img/blog/machine-learning-smart-order-routing.jpg
description: 'sorPRIME — a machine learning smart order routing system: best execution, dark pool liquidity prediction, and risk management. What ML does, and what it does not, in routing.'
---

![Machine Learning Smart Order Routing](/img/blog/machine-learning-smart-order-routing.jpg)

A LinkedIn update on AI-generated trades produced a wide range of questions. Answering them made it worth setting down the project that inspired the update: **sorPRIME (SOR′)** — a machine learning smart order routing system, part of a hybrid exchange and securities services platform.

<!-- truncate -->

## What a smart order router is

A smart order router decides how to execute an order across the venues available. In a market like Canada, liquidity fragmentation is at an all-time high because of the number of venues — Exchange, ECN, ATS, MTF — available. There is therefore a need for an automated process of handling orders aimed at taking the best available opportunity across a range of different venues.

Like other smart order routing systems, SOR′ focuses on three things:

- **Best execution** — use of machine learning to optimize the numerical details per stock.
- **Handling of dark pools** — use of machine learning to predict the distribution of liquidity in the pool.
- **Risk management** — no machine learning here, for now.

That last point is a design choice, not a gap: an aggressive optimization that ignores risk limits is a compliance incident waiting to happen.

## The objective is cost, not profit

It is vital to say that when it comes to smart order routing, the main objective for using machine learning is to **minimize the cost**. It is not about making profitable trades.

For those wondering about the possibility of making money from machine learning, my own experience is that it is indeed much harder to make profitable trades using machine learning techniques — though by no means impossible. Very-short-term trading is a good example: there are many success stories for momentum trading, where the trade's lifespan is in milliseconds, and for mean-reversion trading, with a lifecycle of a few seconds. Beware of the infrastructure cost these require.

What we expect from machine learning in routing is the **single limit order price that maximizes our performance** (TWAP and VWAP) for each stock.

## What the model learns

One thing you learn going through the process is that even though the overall pattern is generally the same for all stocks, the numerical details turn out to be different per stock.

In other words, if you learn from one stock — how far from the bid-ask midpoint we should price the limit order — and apply it to a different stock, performance will not be optimal.

Since the decision is a trade-off between immediacy and price, the main inputs to the learning function are:

- **Number of shares remaining** (inventory).
- **Time remaining** (the horizon).

Other inputs have a positive impact on performance:

- Bid-ask price spread.
- Bid-ask volume imbalance.
- Immediate market order cost.

By reviewing and learning from historical data on remaining inventory (volume) against remaining time for each stock, the system generates optimum numerical details. An order is then created using these values, following one of three over-simplified cases:

| Time left | Action |
|---|---|
| **Lots of time left** | Be patient and wait for the other side to come to us — a limit order deep in the book. |
| **Little time left** | Be aggressive — a limit order close to the bid-ask midpoint. |
| **No time left** | Turn the limit order into a market order. |

As noted above, the overall pattern is the same for all stocks. **It is the numerical details that matter** when generating the order.

## Dark pools and the invisible book

Dark pools are where a lot of liquidity can hide. The problem is that their order books are not visible, so a router sending an order there without any idea of what is there is fishing blindly.

Machine learning predicts the **distribution of liquidity** in the pool from historical data and current market conditions. That lets the router reason about where liquidity is likely to be, rather than only where it is certainly absent.

## Where the model sits in the architecture

The ML model proposes; the rest of the system enforces. Routing decisions pass through risk limits before they hit the wire, and the rules the institution operates under are enforced in the same path.

That separation matters for explainability as well: a decision can be replayed from the inputs the model saw, the predicted costs, and the venue selected.

## Practical conclusions

If you are considering using machine learning for your trading application, keep in mind that:

- **Machine learning is not about finding a novel idea.** It is about consistently finding the optimum paths.
- **Machine learning alone is not the answer.** All sorts of fine-tuning and engineering are also required to obtain the best results.
- **Machine learning in a domain such as trading will always require human interaction.**

## Sources

- Original article: [Machine Learning Smart Order Router](https://www.linkedin.com/pulse/ai-smart-order-routing-over-blockchain-hamid-jahanzad-1) — Hamid Jahanzad, November 16, 2016
- Product documentation: [sorPRIME — machine learning smart order router](/products/ai/sorprime)
- Related: [Where Machine Learning Actually Improves Execution](/blog/where-machine-learning-improves-execution)
- Related: [Learning the Limit Order Price](/blog/learning-the-limit-order-price)
- Smart order routing vertical: [exchange8.dev/docs/products/sor](https://exchange8.dev/docs/products/sor/)
- SOR source on GitHub: [github.com/Exchange8-dev/exchange8-sor](https://github.com/Exchange8-dev/exchange8-sor)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
