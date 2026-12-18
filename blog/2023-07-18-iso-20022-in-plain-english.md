---
title: 'ISO 20022 in Plain English'
slug: iso-20022-in-plain-english
date: 2023-07-18
authors: [logicallymagic]
tags: [bank8, payments, iso-20022, standards]
image: /img/blog/iso-20022-in-plain-english.jpg
description: 'What ISO 20022 actually is, why the world is converging on it, and what it means for the payments stack you are building.'
---

![ISO 20022 in Plain English](/img/blog/iso-20022-in-plain-english.jpg)

"ISO 20022" appears in almost every modern payments roadmap. It is usually introduced with a sentence about migrating legacy formats and then left unexplained. That is a shame, because the standard is conceptually simple — and the shift to it changes what payments systems can carry.

<!-- truncate -->

## What ISO 20022 is

ISO 20022 is an international standard for financial messages, maintained by ISO Technical Committee 68 (Financial Services). It describes a common platform for developing message definitions: a shared methodology, a shared process, and a shared repository. Instead of every payment scheme defining its own field layouts, ISO 20022 defines a single way to describe a message and a registry of message definitions built that way.

The practical result is a family of structured message definitions — for payments, securities, cards, and foreign exchange — all following the same design principles. A *pacs.008* customer credit transfer and a *pacs.009* financial institution credit transfer are examples from the payments family; each is a defined message shape with defined fields and relationships.

The key idea is that an ISO 20022 message is **structured**. Its fields are named, typed, and hierarchical. A payment can carry structured remittance information, a structured party, a structured purpose code — not just free-text references that are parsed by guesswork.

## Why it matters

The old generation of payment messages evolved around fixed-format fields. They could carry an amount, an account, a reference, and not much else. Information that did not fit the format was jammed into narrative fields, where it was unreadable to machines.

ISO 20022 changes what a message can carry:

- **Richer data.** Structured party information, remittance details, purpose codes, and references travel with the payment rather than alongside it.
- **Better screening.** Anti-money-laundering and sanctions screening work far better on structured data than on narrative fields.
- **Straight-through processing.** When every field is named and typed, systems can process more payments without manual repair.
- **Interoperability.** Because the standard defines a shared methodology and repository, schemes can adopt it consistently and integrate more cleanly across borders.

For a bank or a payment service provider, the migration is not just a format swap. A message that carries structured data has to be *handled* structurally — stored, forwarded, and reconciled without flattening the richness back into free text.

## The message families you will actually meet

ISO 20022 groups message definitions into business areas, each with a four-letter prefix. For payments, four families dominate the conversation:

| Family | What it covers | Typical examples |
|---|---|---|
| **pain** — Payments Initiation | The message that initiates a payment | `pain.001` customer credit transfer initiation; `pain.008` direct debit initiation |
| **pacs** — Payments Clearing and Settlement | The messages that move funds between financial institutions | `pacs.008` financial institution credit transfer; `pacs.009` credit transfer (FI to FI) |
| **camt** — Cash Management | Statement, reporting, and reconciliation messages | `camt.053` bank-to-customer statement; `camt.054` debit/credit notification |
| **pdy** — Payment and Reconciliation | Payment status and reconciliation | `pdy.002` payment status report |

These families form a lifecycle: a `pain.001` initiates a payment from a customer to a bank; the bank sends a `pacs.008` to the clearing system or correspondent; the recipient bank receives a statement via `camt.053`. Each message is a defined shape with defined fields, and the fields align across the family.

The practical consequence is that a payments platform can model a single payment object and map it to different message types at the edges — rather than implementing each message type as a separate, incompatible data structure.

## The migration is a global event, not a local one

ISO 20022 adoption is not a single project within one bank. It is a coordinated shift across the world's payment systems, and the timelines matter.

**SWIFT** moved its cross-border payments traffic to ISO 20022 under its **CBPR+** (Cross-Border Payments and Reporting Plus) programme, with the coexistence period for the older MT format ending in November 2025. After that, cross-border messages must be ISO 20022.

**Fedwire** in the United States and **TARGET2** in Europe (now T2) migrated to ISO 20022 as well. Domestic real-time rails, high-value systems, and correspondent banking networks have followed in sequence.

That means an institution's ISO 20022 work is driven by its counterparties: when a correspondent or a clearing system moves, the institution must be able to send and receive the new messages. The migration deadline is whatever the network imposes.

## What changes in the data

It helps to be concrete about what the new messages carry that the old ones could not.

**Structured party information.** Rather than a single name and address block, the message can carry a party identified by name, address, and identifiers such as a BIC or a national registration number — structured so a machine can use it.

**Structured remittance information.** A payment instruction can reference an invoice number, an amount, and a due date as structured fields rather than as a free-text note. That is what makes automated matching of payments to invoices possible.

**Purpose codes.** A standardized code describing why the payment was made — salary, rent, invoice settlement, tax — which is useful for screening, reporting, and categorisation.

**Enriched routing details.** Intermediary institutions, account relationships, and charge information are represented in defined fields, reducing the ambiguity that has historically caused payment repairs.

The overall theme: **the fields are named and typed**, so the data is available to software without being parsed out of narrative text.

## Why the rich data is the point

The case for ISO 20022 is not aesthetics. Rich structured data solves specific, expensive problems.

**Sanctions and AML screening.** Screening systems work dramatically better on structured fields — a party name, an identifier, a country — than on a free-text narrative. Fewer false positives, fewer misses.

**Straight-through processing.** When every field is named and typed, payment systems can process more payments without manual intervention, which is where the cost in cross-border payments has historically lived.

**Reconciliation.** A payment that carries structured remittance information can be matched to what it was paying automatically. The reconciliation team's manual matching work shrinks.

**Data analytics.** Spending patterns, payment purpose, and counterparty relationships become queryable when they are structured fields rather than text.

## A common language for payments

ISO 20022 is not a rulebook for what payments you may send. It is a common language for describing them. Individual schemes layer their own rules on top: what fields are mandatory, what codes are valid, what the cut-off times are.

That is why the ISO 20022 website describes its purpose as *a single standardisation approach (methodology, process, repository) to be used by all financial standards initiatives*. The standard provides the grammar; the schemes provide the vocabulary and the rules.

## What it means for your stack

If you are building a payments platform, ISO 20022 should be a first-class input, not an edge-case adapter. That has a few concrete implications.

**Model the message, not the string.** Store and route payments as structured objects — parties, remittances, references — so that the information survives every hop. Flattening to a string and re-parsing loses the very value the standard adds.

**Treat the scheme as configuration.** Different networks and correspondents apply different rules. Keeping orchestration scheme-agnostic while applying scheme-specific profiles is what makes one engine serve many rails.

**Make reconciliation structural.** Structured messages make it possible to reconcile a payment against its reference fields deterministically. That is what turns a ledger from a record of amounts into a record of transactions.

**Handle the coexistence period.** During migrations, old and new formats run in parallel. A platform that can carry both, map between them, and track which messages can be sent on which rail is the difference between a painful migration and a tractable one.

## How Bank8 handles it

**Bank8**, the banking vertical of the Sentin8 platform, provides **ISO 20022 payment orchestration** across correspondents and schemes. The orchestration layer is scheme-agnostic — it processes payments using the global message standard — while each scheme's rules are applied as configuration rather than forked code.

The combination with the double-entry core ledger matters: once a payment is orchestrated, its effect on the books is an immutable double-entry posting, so the structured data is not just carried, it is reconciled.

## The short version

ISO 20022 is a shared way to describe financial messages, designed so that data travels intact and can be processed by machines without manual repair. The world's payment systems are converging on it, and a payments stack that models its messages structurally is positioned to take advantage of that convergence rather than be rewritten by it.

## Sources

- ISO 20022, *What is ISO 20022* — message definitions, repository, development and maintenance
- ISO 20022 message catalogue and financial repository
- Bank8 documentation: [Bank8 — banking, payments & Open Banking](/products/sentin8-platform/bank8)
- Sentin8 platform: [sentin8.dev](https://sentin8.dev/)
- Platform source on GitHub: [github.com/Sentin8/sentin8](https://github.com/Sentin8/sentin8)
- Bank8 website: [bank8.dev](https://bank8.dev/)
- Payments source on GitHub: [github.com/Bank8-dev/bank8-payments](https://github.com/Bank8-dev/bank8-payments)
