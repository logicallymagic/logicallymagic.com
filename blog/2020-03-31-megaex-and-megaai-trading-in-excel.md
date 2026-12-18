---
title: 'Trading and ML Inside Excel'
slug: megaex-and-megaai-trading-in-excel
date: 2020-03-31
authors: [logicallymagic]
tags: [traderprime, capital-markets, trading, excel, machine-learning]
image: /img/blog/megaex-and-megaai-trading-in-excel.jpg
description: 'MegaEX brings real-time market data and execution into Excel; MegaAI makes machine learning algorithms usable like native Excel functions. Trading where the analysts already work.'
---

![Trading and ML Inside Excel](/img/blog/megaex-and-megaai-trading-in-excel.jpg)

Many traders and analysts live in Excel. The usual integration answer is an export/import cycle: dump data out, build a model, copy the result back. By the time the numbers are in the spreadsheet, they are stale.

**MegaEX** and **MegaAI** take the opposite approach: put the real-time data, the execution, and the machine learning **inside Excel**.

<!-- truncate -->

## MegaEX — real-time data and execution

MegaEX is a **native Excel plugin** providing real-time algorithmic trading for Excel. In combination with **MegaDT** — the market data processing system — it supplies full trading capabilities: real-time data and execution.

That means a trader can operate fully from Excel while taking advantage of Excel's feature-rich functions and charts:

- **Live market data** in cells, updated as the book moves.
- **Execution** from the spreadsheet — place, amend and cancel orders without leaving the workbook.
- **Analysis in place** — the formulas and charts the trader already trusts, operating on numbers that are current.

No export/import cycle, and no stale numbers.

## MegaAI — machine learning as an Excel function

In conjunction with MegaAI, one can use all machine learning algorithms as easily as any other Excel native function.

The machine learning framework includes:

- **Classification** — Support Vector Machines, Neural Networks, Deep Learning.
- **Clustering** — K-Means, K-Modes, Mean-Shift, Gaussian Mixture Models.
- **Regression** — multiple linear regression, multivariate linear regression.
- **Distributions** — parametric and non-parametric estimation, univariate distributions.
- **Kernel algorithms** — kernel Support Vector Machines, multi-class and multi-label machines, Sequential Minimal Optimization.

The point is not that Excel is the ideal environment for numerical computing. It is that the analyst's model can move from a notebook to a decision — evaluated live against current market data — without a re-platforming project.

## Why this matters for the desk

There is a pattern in trading technology where the distance between the analysis and the action determines how often the analysis is used.

When a model requires a deployment to a strategy server before it can be tested, it is tested less often. When the model is a formula in the workbook the trader is already looking at, the loop is short: change a parameter, see the result on live data, decide.

That is not a replacement for institutional algorithmic trading — it is the research and operator layer beside it.

## A note on the "live Excel" design

Making Excel a trading terminal requires the same discipline as any low-latency system:

**Push rather than pull.** Data updates are pushed into the workbook as they arrive, rather than fetched on recalc.

**Backpressure and throttling.** A spreadsheet recalculating an entire workbook on every tick would be useless; updates must be delivered at a rate the workbook can absorb.

**Safety.** Execution from a spreadsheet is real execution: order entry goes through the same validation and pre-trade risk as the API and GUI.

**The platform does the heavy lifting.** The market data processing and the model inference happen in the platform; Excel hosts the interaction.

## The whole traderPRIME suite

| Component | What it gives the trader |
|---|---|
| **GUI** | A trading workspace designed for screen real estate |
| **API** | Super-fast APIs in C++, C#, Rust, JAVA, Python, R, JAVA Scripts, VB, Shell |
| **MegaDT** | Market data processing for the venues' combined message volumes |
| **MegaEX** | Real-time market data and execution inside Excel |
| **MegaAI** | Machine learning as native Excel functions |

All of it runs on Apple/iOS, Windows, Linux and Android, on Intel/ARM, 64-bit/32-bit — so the analyst's environment is not the constraint.

## Who this is for

- **Traders who model in Excel** and want their workbook to reason about live markets.
- **Analysts** whose models should be evaluated against current data without a deployment.
- **Desks** that want a fast execution path next to the spreadsheet, not instead of it.

## Sources

- Original article: [AI-Assisted Ultra-Low-Latency Cross-Asset Trading Platform](https://www.linkedin.com/pulse/traderprime-ai-assisted-ultra-low-latency-cross-asset-hamid-jahanzad) — Hamid Jahanzad, February 22, 2020
- Product documentation: [traderPRIME — AI-assisted ultra-low-latency cross-asset trading](/products/capital-markets/traderprime)
- Related: [40 Billion Market Data Messages a Day](/blog/designing-for-forty-billion-market-data-messages)
- Related: [Ultra-Low-Latency Cross-Asset APIs](/blog/ultra-low-latency-cross-asset-apis)
- Trade8 website: [trade8.dev](https://trade8.dev/)
- Trade8 source on GitHub: [github.com/Trade8-dev/trade8](https://github.com/Trade8-dev/trade8)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
