---
title: 'Open Banking as a Revenue Line'
slug: open-banking-as-a-revenue-line
date: 2023-09-26
authors: [logicallymagic]
tags: [bank8, openfin8, open-banking, open-finance]
image: /img/blog/open-banking-as-a-revenue-line.jpg
description: 'Open banking is often framed as a compliance cost. It can be a product. Here is how consent-based data sharing turns into recurring revenue.'
---

![Open Banking as a Revenue Line](/img/blog/open-banking-as-a-revenue-line.jpg)

Open banking is usually introduced to bank executives as an obligation: the regulator is going to require you to let customers share their data with third parties, and you should get ready. That framing is technically correct and strategically limiting. Data access, done properly, is a product line — not just a cost centre.

<!-- truncate -->

## The obligation, briefly

Open banking requires an institution to share a customer's financial data with registered third parties, at the customer's request and under explicit consent. The customer decides who sees what; the institution provides the rails; the third party builds the service.

That is the minimum. The interesting question is what happens when you build those rails well.

## The history: screen scraping was the first open banking

It is worth remembering why open banking exists. Before consented APIs, data-sharing happened by **screen scraping**: a customer gave a third-party app their online banking username and password; the app logged in on their behalf and scraped the statements.

Screen scraping works, which is why it became widespread. It is also adversarial:

- The customer gives away their credentials — the third party can do anything the customer can do.
- The bank sees automated traffic that looks like an attack, and defends against it.
- Access is brittle: whenever the bank changes its login page, the scraper breaks.
- Consumers can rarely see or revoke what they shared.
- There is no standard for what data is returned or how.

Open banking replaced that with a consent-based API: the customer never shares their credentials, access is scoped to the data they approve, and it can be revoked.

## Why it becomes a revenue line

Three things change once you have a proper consent and data-exchange layer.

**You can sell data products.** Aggregation, categorisation, and enriched statements are valuable to fintechs, accountants, and enterprise customers. An institution that can serve those requests under compliant consent is not just satisfying a rule — it is supplying a market.

**You can partner rather than compete.** A fintech that can build on your API instead of screen-scraping your customer's credentials is a partner you can bill, co-market with, and integrate with. Screen scraping is adversarial; an API relationship is commercial.

**You can reduce cost at the same time.** Consent-based APIs are cheaper to operate than the operational burden of handling credential-sharing disputes, fraud claims, and data-access complaints. The same investment that creates a product line also removes a cost.

There is a fourth, quieter benefit: **a better customer experience**. A customer who can see all their accounts in one place — including accounts at other institutions — is more engaged with their primary bank, not less. The institutions that embrace data access tend to be the ones customers consolidate around.

## What the data is actually used for

The revenue isn't hypothetical; it comes from concrete use cases that third parties already build:

- **Account aggregation and personal finance management** — a complete view of a customer's finances across institutions.
- **Lending and credit assessment** — verifying income and cash flow with consented data instead of paper statements.
- **Payments initiation** — paying from a bank account directly, with the bank's approval, rather than through cards.
- **Accounting and tax** — feeding reconciled transaction data into accounting software.
- **Identity and verification** — confirming a customer's account ownership and details.

Each is a service a partner sells. The institution supplying the rails is in a position to share in that value — through partner agreements, premium data products, or simply through the retention that comes from being the bank customers connect to.

## How consent works in practice

A consent-based model has several moving parts, and getting them right is what separates a compliant endpoint from a product.

**The consent grant.** The customer explicitly approves sharing specific data — accounts, fields, time period — with a specific registered recipient. The grant is recorded with its scope and expiry.

**The recipient registry.** Every third party must be registered and known. The institution knows who is allowed to ask, under what terms, and can suspend or remove a recipient that abuses the privilege.

**Revocation.** The customer can withdraw consent at any time. Crucially, revocation takes effect on the very next call — not at the end of a billing cycle.

**Data minimization.** The response contains only the data the consent covers. A partner that asked for balances does not get full transaction history.

**Audit.** Every access is recorded: who requested what, under which consent, and when.

## What a proper platform looks like

The difference between a bare compliance endpoint and a revenue-generating data platform is the consent and governance layer around it.

### Consent is the product surface

Every data request passes through a consent check — valid, unexpired, and scope-covered. Revocation stops serving on the very next call. This is not just a compliance requirement; it is what makes the data product *safe to sell*. A customer who can see exactly what was shared and revoke it at any time is a customer who will consent again.

### Data minimization is architectural

Responses are projected to the granted fields before serialization — narrowed by scope, product category, and requested fields. A partner who asks for balance and transaction data gets balance and transaction data, not the customer's entire profile. That discipline is what regulators and customers both expect.

### Jurisdiction is configuration

Open banking standards differ by market: FDX in North America, the Open Banking Limited standard in the UK, Open Finance Brasil, Berlin Group in the EU, and the Consumer Data Right in Australia. An institution that wants to serve partners across markets needs adapters, not forks — one kernel, per-jurisdiction profiles.

## The standards landscape

The **Financial Data Exchange (FDX)** is a leading technical standards body for open finance, with broad membership across banks, fintechs, and consumer advocates. Its API standard defines the common data-sharing interface used across North America; it has been releasing versions on a regular cadence and is expanding beyond banking data into adjacent data families such as payroll.

Other markets have their own long-established standards, and the direction of travel is consistent: structured APIs, explicit consent, and registered recipients.

A few of the major frameworks, and why they differ:

| Market | Standard | Notable characteristics |
|---|---|---|
| Canada / US | **FDX API** | Industry-led standard with broad membership; read and write APIs; expanding beyond banking |
| United Kingdom | **OBL Read/Write API** | Established since the UK's open banking rollout; a reference implementation many markets studied |
| EU | **Berlin Group openFinance** | A framework of APIs adopted by many European banks |
| Brazil | **Open Finance Brasil** | Phased expansion from banking into investments, insurance, and pensions |
| Australia | **Consumer Data Right** | Sector-agnostic by legislation, covering energy and other sectors as well as banking |

## What regulation is doing

Governments have been moving from industry-led standards to legislated frameworks.

In the US, open banking is developing through market standards (FDX) alongside regulatory activity at the Consumer Financial Protection Bureau. In the EU, the revised Payment Services Directive (PSD2) opened banking data to third parties, with a further open-finance proposal extending the model to broader financial data. In the UK, the open banking framework is transitioning to a new entity to oversee open finance and smart data. In Canada, the federal government has been developing a **consumer-driven banking** framework — legislation to formalize consumer data access across the financial sector.

The common direction is the same everywhere: consumers get a right to access and share their own financial data, through regulated, consented, standards-based APIs.

For an institution, that means the question is not whether to build data-access capability, but whether to build it as a compliance checkbox or as a platform.

## How logically MAGIC approaches it

Two products cover this space.

**Bank8**, the banking vertical of the Sentin8 platform, includes **FDX data exchange** — open banking data sharing for fintech and enterprise partnerships, compliant from day one — alongside its double-entry core ledger and ISO 20022 payment orchestration.

**OpenFin8**, the open-finance vertical, is the consent authority, recipient registry, and jurisdiction adapter layer. It provides:

- a **consent authority** where every provider route passes consent middleware on top of row-level security, so revocation stops serving on the very next call;
- a **recipient registry** so registered third parties are known and governed;
- **data minimization by construction**, with responses projected to granted fields before serialization;
- **jurisdiction adapters** for FDX, OBL, and beyond, built on one shared kernel with zero forks.

The combination is designed so that banking is the first sector, not the container: open finance extends to adjacent data families as the standards do.

## A practical starting point

For an institution thinking about this in 2023, the sequence is usually:

1. **Get the consent model right** — explicit, revocable, field-minimized, and visible to the customer.
2. **Stand up a compliant, standards-based API** — FDX in North America is the natural default.
3. **Open the door to partners** — registered recipients, clear terms, and a way to bill for premium data.
4. **Treat it as a platform** — one kernel, per-market adapters, reusable across products.

Open banking starts as a compliance requirement. Institutions that build it properly end up with something more durable: a consent-first data platform that other businesses want to connect to.

## Sources

- Financial Data Exchange — open finance standards and API releases
- OpenFin8 documentation: [OpenFin8 — open finance](/products/sentin8-platform/openfin8)
- Bank8 documentation: [Bank8 — banking, payments & Open Banking](/products/sentin8-platform/bank8)
- Sentin8 platform: [sentin8.dev](https://sentin8.dev/)
- Platform source on GitHub: [github.com/Sentin8/sentin8](https://github.com/Sentin8/sentin8)
- Bank8 website: [bank8.dev](https://bank8.dev/)
- Bank8 source on GitHub: [github.com/Bank8-dev/bank8](https://github.com/Bank8-dev/bank8)
- OpenFin8 website: [openfin8.dev](https://openfin8.dev/)
- OpenFin8 source on GitHub: [github.com/OpenFin8/openfin8](https://github.com/OpenFin8/openfin8)
