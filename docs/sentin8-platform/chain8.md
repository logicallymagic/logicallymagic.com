---
title: Chain8 — multi-asset settlement chain
sidebar_label: Chain8
sidebar_position: 7
description: Chain8 is the multi-asset settlement chain vertical of the Sentin8 platform — a permissioned, account-based, deterministic chain for registered assets, where each asset's type is its rule profile.
image: /img/project-grid/chain8.png
keywords: [settlement chain, stablecoin, tokenised assets, settlement finality, asset registry, asset type, rule profile, reserve attestation, redemption, post-quantum, ml-dsa]
---

import Link from '@docusaurus/Link';

# Chain8

<div className="doc-image-frame">
  <img src="/img/project-grid/chain8.png" alt="Chain8" />
</div>

Chain8 is the multi-asset settlement chain vertical of the Sentin8 platform: a
permissioned, account-based, deterministic chain for registered assets. An
asset's **type** is its rule profile — backing basis, redemption basis, mint
evidence, income class, and denomination — so the stablecoin type is simply the
default one.

## What it is

A settlement rail for registered assets rather than a stablecoin-only chain.
Settlement finality is separated from fiat movement: the chain records settled
balances, outstanding redemption claims, and day-close exposure for identified
participants, while Bank8 supplies fiat postings, payouts, and the business
date one-way.

An asset type is not a label. Two assets of the same type are indistinguishable
to the mechanism, so the type is the tuple of answers the mechanism reads from
data: **backing basis** (par, NAV, quantity), **redemption basis** (par, NAV, in
kind, none), **mint evidence** (fiat posting, subscription, custody
attestation), and **income** (none, or a distribution declared by the issuer's
rule), plus the per-asset decimals and reference currency.

| Asset type | Backing | Redemption | Mint evidence |
| --- | --- | --- | --- |
| **Stablecoin** (default) | par | par, 1:1 in the reference currency | fiat posting + reserve attestation |
| **Tokenised fund** | NAV | NAV | cash subscription + fund-unit attestation |
| **Tokenised bond** | NAV | at maturity or NAV | subscription + issuance record |
| **Tokenised equity** | NAV | NAV | subscription + share issuance record |
| **Commodity** | quantity (spot value) | in kind or cash at spot | custody attestation |
| **Tokenised receivable** | NAV | on receivable settlement | asset-level evidence |

There is no Ethereum in the trust boundary — no EVM, no Solidity, no public
base layer, no second value asset, and no public DeFi composability. The
controls that a regulated issuer needs live in the protocol state machine, not
in a token contract.

| Service | Role |
| --- | --- |
| **Chain8:Node** | The settlement chain: ordered blocks, deterministic state roots, balances, issuance, redemption, and validator finality. |
| **Chain8:Issuer** | The issuer surface: funding review, account controls, mint authorization, redemption, and payout reconciliation. |
| **Chain8:Reserve** | Qualified custodian positions per asset, pinned closes, valuations, and the daily per-asset backing test. |
| **Chain8:Regulatory** | Periodic reports, incident and significant-change notices, policies, complaints, and the retention record. |
| **Chain8:Admin** | The staff-only operator console — an SDUI host over the admin pages each service publishes. |
| **chain8-sdk** | The shared client contract: canonical signed operations and events. |

## Why it matters to your business

- **Settlement that cannot be rolled back after the audit snapshot.** A
  finalized block is final; the same ordered transactions produce the same
  state root on every node, and history is never rewritten.
- **Any future asset is a new asset record, not a new release.** A new
  stablecoin is an asset row plus its reserve and regulatory configuration; a
  new asset type is a rule-profile row — never a code branch.
- **Supply changes only by mint or redeem.** An authority-signed mint carrying
  the settled evidence the asset's rule requires, or a holder-signed redeem at
  the asset's redemption basis with a fee inside the asset's own cap. There is
  no other supply-changing operation.
- **Backing is proven per asset, daily.** The daily test reads supply at the
  day-close block height and the reserve market value at the same instant, on
  the asset's backing basis (par for a stablecoin, NAV or spot value for
  another type); no asset's surplus offsets another's shortfall, and a breach
  blocks that asset's next mint.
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
| **Settlement chain** | Account-based balances per registered asset with deterministic BFT finality and a state root per height. |
| **Asset registry** | Each asset is a row — code, type, reference currency, decimals, fee cap, issuer authority, reserve eligibility, status — and its type carries the rule profile. |
| **Transfers** | Move any registered asset between admitted accounts; frozen accounts are blocked. |
| **Issuance & redemption** | Authority-only mint gated by the evidence the asset's rule requires; redemption on the asset's basis, on request, within the asset's rule window. |
| **Account admission** | One account per KYC'd legal entity with residency recorded; admit, deny, freeze, unfreeze, and close at zero balance. |
| **Reserve & daily backing test** | Qualified custodian positions per asset, the end-of-day test at the day-close height, and mint blocked on a breach. |
| **Regulatory surfaces** | Periodic filings, incident and significant-change notices, policies, complaints, and five-year records retention. |

## Built on the Sentin8 platform

Chain8 contains no platform infrastructure of its own — identity, live policy,
events, scheduling, signing, secrets, and telemetry come from the platform
services. Fiat postings, payouts, and the business date are consumed one-way
from Bank8; Bank8 never depends on Chain8.

## Who it's for

- **Issuers of regulated assets** — stablecoins, tokenised funds, bonds,
  equities, commodities, and receivables — that need a settlement record whose
  order cannot be rewritten after finality, with backing and regulatory
  evidence as a side effect of normal operation.
- **Banks and regulated institutions** launching a tokenised product without
  building a chain, a reserve ledger, and a regulatory reporting stack.
- **Consortiums** where independent operators must agree on transaction order
  without trusting a single writer.

## Product website

<Link to="https://chain8.dev/">chain8.dev</Link> — the chain, the asset
registry and asset types, and the regulatory surfaces, with harvested design
and API reference documentation.
