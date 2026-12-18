---
title: 'securitiesPRIME: Clearing in Near Real Time'
slug: securitiesprime-instant-clearing
date: 2017-04-10
authors: [logicallymagic]
tags: [securitiesprime, capital-markets, clearing, blockchain]
image: /img/blog/securitiesprime-instant-clearing.jpg
description: 'securitiesPRIME is a blockchain-based securities services platform designed to clear trades nearly instantly, with chainPRIME providing the blockchain infrastructure.'
---

![securitiesPRIME: Clearing in Near Real Time](/img/blog/securitiesprime-instant-clearing.jpg)

In a conventional market, a trade and its settlement are separated by time — often days. **securitiesPRIME** is the part of the platform story that addresses that gap: a blockchain-based securities services platform designed to clear trades nearly instantly.

<!-- truncate -->

## Why settlement takes time

The settlement cycle of a securities market is a long chain of intermediaries — clearing house, custodian, depository, transfer agent — each keeping its own records and reconciling with the next.

Each link buys safety: netting reduces the number of movements, central counterparties manage risk, custodians hold assets. Each link also costs time: a trade on Monday may not be final until Wednesday, and the records that show it must be reconciled at every step.

The T+2 cycle is not a law of nature. It is a consequence of a records architecture designed around periodic reconciliation.

## What the ledger changes

A shared ledger does not eliminate the need for clearing. It changes the unit of reconciliation.

If the **transfer of the security** and the **transfer of the payment** are recorded on shared ledgers, then the fact of ownership can move at the same time as the fact of payment — atomically, with both parties able to verify the result. There is no separate step where one party holds the record and the other waits for confirmation.

That is the promise behind **securitiesPRIME**: clear trades nearly instantly, because the record of the trade and the record of ownership move together.

## What has to be true for that to work

"Near-instant clearing" is not a single feature; it is a set of properties that must hold simultaneously.

**Atomic delivery-versus-payment.** The security leg and the cash leg must both succeed or both fail. The multi-asset support of the underlying chain is what makes a two-way atomic exchange possible.

**Finality and ordering.** Both parties must agree on which transfer happened first and that it cannot be undone by a later block. A ledger whose finality is probabilistic needs a policy for when a trade is considered settled.

**Identity and authority.** Ownership can only move if the system knows who the parties are and that they are authorised to act. Identity, authorisation and audit are part of settlement, not separate projects.

**Permissioned membership.** A securities network is not open to arbitrary participants. The chain's permission management decides who can connect, hold assets, and confirm transactions.

**Regulatory records.** A supervisor must be able to reconstruct what happened and why. An append-only log with evidence-grade audit is the enabling property.

## How it fits the platform

securitiesPRIME sits in the PRIME suite alongside the rest of the trading lifecycle:

| Component | Role in the settlement story |
|---|---|
| **exchangePRIME** | The venue where trades are matched, acting as Exchange, ECN, MTF or ATS |
| **chainPRIME** | The blockchain infrastructure — multi-asset translation across chains |
| **securitiesPRIME** | The blockchain-based securities services platform that clears trades near-instantly |
| **brokerPRIME** | The resilient, self-healing brokerage platform around the trade lifecycle |
| **traderPRIME** | The cross-asset trading and execution management workspace |
| **sorPRIME** | Smart order routing that finds the best execution across venues |

The design intent is that **the settlement leg is not an integration project**: chainPRIME provides the blockchain infrastructure, securitiesPRIME provides the securities services layer, and exchangePRIME treats the result as part of its market model.

## The honest limits

Two cautions belong in any such article.

**"Near-instant" is a claim about the ledger, not the market.** Legal settlement, regulatory reporting and custody obligations still exist. The ledger can shorten the path between them; it does not remove them.

**Atomicity across chains is the hard part.** Clearing near-instantly is straightforward when the security and the cash live on the same ledger and much harder when they do not. That is why chainPRIME's cross-asset atomic operations are a prerequisite, not a detail.

## The direction of travel

A securities market with near-instant clearing changes more than its settlement cycle. It changes what a broker can promise a client, what a custodian's inventory means, and how much capital is tied up in the gap between trade and settlement.

That gap is a records problem before it is a technology problem — and a shared, verifiable ledger is the right tool for it.

## Sources

- Original article: [An Advanced Hybrid Securities Exchange](https://www.linkedin.com/pulse/advanced-hybrid-securities-exchange-hamid-jahanzad) — Hamid Jahanzad, March 13, 2017
- Product documentation: [exchangePRIME — an advanced hybrid securities exchange](/products/capital-markets/exchangeprime)
- Related: [chainPRIME: Multi-Asset Translation Layer](/blog/chainprime-multi-asset-translation-layer)
- Related: [Anatomy of a Hybrid Securities Exchange](/blog/anatomy-of-a-hybrid-securities-exchange)
- Exchange8 website: [exchange8.dev](https://exchange8.dev/)
- Exchange8 source on GitHub: [github.com/Exchange8-dev/exchange8](https://github.com/Exchange8-dev/exchange8)
- Clearing source on GitHub: [github.com/Exchange8-dev/exchange8-clearing](https://github.com/Exchange8-dev/exchange8-clearing)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
