---
title: 'chainPRIME: Multi-Asset Translation Layer'
slug: chainprime-multi-asset-translation-layer
date: 2017-03-27
authors: [logicallymagic]
tags: [chainprime, capital-markets, blockchain, architecture]
image: /img/blog/chainprime-multi-asset-translation-layer.jpg
description: 'chainPRIME sits between a securities exchange and any blockchain, providing cross-asset concurrent and atomic operations. exchangePRIME is blockchain-agnostic because of it.'
---

![chainPRIME: Multi-Asset Translation Layer](/img/blog/chainprime-multi-asset-translation-layer.jpg)

A hybrid exchange should not be married to one blockchain. **chainPRIME** exists so it does not have to be: it is the multi-asset blockchain translation layer that gives exchangePRIME and securitiesPRIME a single interface to multiple chains.

<!-- truncate -->

## What a translation layer does

chainPRIME provides **cross-asset concurrent and atomic operations** over blockchain infrastructure. It is used in two places:

- by **exchangePRIME**, where blockchain-based assets are traded alongside traditional securities;
- by **securitiesPRIME**, where chainPRIME provides the blockchain infrastructure for near-instant clearing.

In the case of a blockchain-based asset exchange, exchangePRIME is **blockchain-agnostic** thanks to chainPRIME. The platform at that time supported MultiChain and MegaBC blockchains, with third-party implementation discussions under way for Hyperledger.

## The two jobs in the name

**Translation.** Each blockchain has its own data model, transaction model, and API. An exchange does not want its order and settlement logic to change with each one. chainPRIME translates between the venue's notion of an asset and the chain's.

**Multi-asset.** Traditional venues trade one instrument per book; a hybrid venue may have securities and tokenised assets in the same session. The layer has to represent several asset types across chains with the same semantics.

## Why MultiChain was a good fit

In my opinion the team at Coin Sciences has done a fine job from architecture to development of MultiChain. It enhances standard blockchains in several ways, including:

- **Native multi-asset support.** All asset quantities are verified at the network level, enabling safe atomic two- or multi-way exchanges of assets between participants.
- **Permission management.** One or several administrators control exactly who can connect to the network, create new assets, and send, receive, or confirm ("mine") transactions. Permissions are updated and enforced via the blockchain.

Those two properties are exactly what a securities venue needs from a ledger: assets with quantities the network itself validates, and membership the network itself enforces.

## MegaBC

**MegaBC** is our own R&D implementation of a private multi-asset blockchain, providing cross-asset concurrent and atomic operations. Although a fully functional blockchain, its sole purpose is R&D — it exists to explore the design space chainPRIME has to abstract.

Building on two chains — one third-party, one our own — made the abstraction honest. A translation layer tested against only one chain is a wrapper; tested against two, it starts to behave like a standard.

## Why not pick one chain and be done?

Picking one chain is simpler today and more expensive later. Three reasons:

**The ledger is a narrow layer.** A blockchain should be treated as a ledger — recording state changes that must be shared and verifiable — not as an application platform. That narrow contract is easier to implement for more than one chain than a wide one would be.

**The future is a pool of interconnected chains.** Each implementation is good for certain use cases; what matters then is interoperability among implementations — the ability to verify and act on what another ledger records.

**Regulatory reality differs.** A venue operating an MTF in Europe and an ATS in Canada may face different settlement requirements. A translation layer lets the venue adopt whichever chain satisfies the requirement, per asset, without re-platforming.

## The atomic operations property

The requirement that matters most is **atomicity**: a securities leg (a transfer of a security on one ledger) and a cash leg (a transfer of funds on another) must either both occur or neither.

That is the "atomic multi-way exchange" MultiChain's native multi-asset support enables at the network level, and the property chainPRIME exposes as a single operation to the venue.

It is also where the design pressure shows: atomicity across assets is easy when they live on one chain, harder when they span two, and only practical at all if the abstraction has been designed with it from the start.

## What chainPRIME is not

It is not a consensus algorithm, and it is not a new blockchain. It is an **integration layer**: a stable interface between venues that speak the language of markets and ledgers that speak the language of blocks.

Keeping that boundary clear is what lets exchangePRIME stay focused on matching and market structure, and securitiesPRIME stay focused on settlement, while the chains underneath evolve.

## Sources

- Original article: [An Advanced Hybrid Securities Exchange](https://www.linkedin.com/pulse/advanced-hybrid-securities-exchange-hamid-jahanzad) — Hamid Jahanzad, March 13, 2017
- Product documentation: [exchangePRIME — an advanced hybrid securities exchange](/products/capital-markets/exchangeprime)
- Related: [securitiesPRIME: Clearing in Near Real Time](/blog/securitiesprime-instant-clearing)
- Related: [Anatomy of a Hybrid Securities Exchange](/blog/anatomy-of-a-hybrid-securities-exchange)
- Exchange8 website: [exchange8.dev](https://exchange8.dev/)
- Clearing source on GitHub: [github.com/Exchange8-dev/exchange8-clearing](https://github.com/Exchange8-dev/exchange8-clearing)
- Settlement source on GitHub: [github.com/Exchange8-dev/exchange8-settlement](https://github.com/Exchange8-dev/exchange8-settlement)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
