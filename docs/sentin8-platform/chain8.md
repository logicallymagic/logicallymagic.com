---
title: Chain8 — multi-asset settlement chain
sidebar_label: Chain8
sidebar_position: 7
description: Chain8 is the autonomous, quantum-safe, multi-asset settlement chain vertical of the Sentin8 platform — a permissioned, account-based, deterministic chain for registered stablecoins.
image: /img/project-grid/chain8.png
keywords: [settlement chain, stablecoin, settlement finality, asset registry, reserve attestation, par redemption, post-quantum, ml-dsa]
---

import Link from '@docusaurus/Link';

# Chain8

<div className="doc-image-frame">
  <img src="/img/project-grid/chain8.png" alt="Chain8" />
</div>

Chain8 is the multi-asset settlement chain vertical of the Sentin8 platform: a
permissioned, account-based, deterministic chain for registered stablecoins.
Every stablecoin is an asset row — reference currency, par value, fee cap,
issuer authority, reserve eligibility, and jurisdiction are configuration, not
code.

## What it is

A settlement rail for any regulated stablecoin. Admitted participants settle
balances in seconds with deterministic finality, while fiat movement is
composed one-way from Bank8. Settlement finality is separated from fiat
movement: the chain records settled balances, outstanding redemption claims,
and day-close exposure for identified participants.

There is no Ethereum in the trust boundary — no EVM, no Solidity, no public
base layer, no second value asset, and no public DeFi composability. The
controls that a regulated issuer needs live in the protocol state machine,
not in a token contract.

| Service | Role |
| --- | --- |
| **Chain8:Node** | The settlement chain: ordered blocks, deterministic state roots, balances, issuance, redemption, and validator finality. |
| **Chain8:Issuer** | The issuer surface: funding review, mint authorization, par redemption, and payout reconciliation. |
| **Chain8:Reserve** | Qualified custodian positions per asset, pinned closes, valuations, and the daily per-asset par test. |
| **Chain8:Regulatory** | Periodic reports, incident and significant-change notices, policies, complaints, and the retention record. |
| **Chain8:Admin** | The staff-only operator console — an SDUI host over the admin pages each service publishes. |
| **chain8-sdk** | The shared client contract: canonical signed operations and events. |

## Why it matters to your business

- **Settlement that cannot be rolled back after the audit snapshot.** A
  finalized block is final; the same ordered transactions produce the same
  state root on every node, and history is never rewritten.
- **Any future stablecoin is a new asset record, not a new release.** Another
  currency, another issuer, or another reserve basket is configuration — no
  code branch on an asset code.
- **Supply changes only by mint or redeem.** An authority-signed mint carrying
  a reserve attestation reference and a fiat posting reference, or a
  holder-signed redeem at par with a fee inside the asset's own cap. There is
  no other supply-changing operation.
- **Reserve coverage is proven per asset, daily.** The par test reads supply at
  the day-close block height and the reserve market value at the same instant;
  no asset's surplus offsets another's shortfall, and a breach blocks that
  asset's next mint.
- **Controls at the protocol, not in a contract.** Admission bound to a
  verified legal entity and its residency, freeze and deny, authority-only
  mint, and a fee cap enforced at validation are operations of the state
  machine.
- **Post-quantum by construction.** Validator, issuer-authority, and account
  keys are resolved by reference from Sentin8, and signatures are ML-DSA-65
  with no classical fallback.

## Core capabilities

| Capability | Why it matters |
| --- | --- |
| **Settlement chain** | Account-based balances per registered stablecoin with deterministic BFT finality and a state root per height. |
| **Asset registry** | Each stablecoin is an asset row: code, reference currency, par value, fee cap, issuer authority, reserve eligibility, status. |
| **Transfers** | Move any registered asset between admitted accounts; frozen accounts are blocked. |
| **Issuance & redemption** | Authority-only mint gated by reserve attestation and fiat posting; par redemption on request, no minimum, within the asset's rule window. |
| **Account admission** | One account per KYC'd legal entity with residency recorded; admit, deny, freeze, unfreeze, and close at zero balance. |
| **Reserve & daily par test** | Qualified custodian positions per asset, the end-of-day par test at the day-close height, and mint blocked on a breach. |
| **Regulatory surfaces** | Periodic filings, incident and significant-change notices, policies, complaints, and five-year records retention. |

## Built on the Sentin8 platform

Chain8 contains no platform infrastructure of its own — identity, live policy,
events, scheduling, signing, secrets, and telemetry come from the platform
services. Fiat postings, payouts, and the business date are consumed one-way
from Bank8; Bank8 never depends on Chain8.

## Who it's for

- **Stablecoin issuers** that need a settlement record whose order cannot be
  rewritten after finality, with reserve and regulatory evidence as a side
  effect of normal operation.
- **Banks and regulated institutions** launching a payments stablecoin without
  building a chain, a reserve ledger, and a regulatory reporting stack.
- **Consortiums** where independent operators must agree on transaction order
  without trusting a single writer.

## Product website

<Link to="https://chain8.dev/">chain8.dev</Link> — the chain, the stablecoin
asset registry, and the regulatory surfaces, with harvested design and API
reference documentation.
