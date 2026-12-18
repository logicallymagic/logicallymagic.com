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

## A common language for payments

ISO 20022 is not a rulebook for what payments you may send. It is a common language for describing them. Individual schemes layer their own rules on top: what fields are mandatory, what codes are valid, what the cut-off times are.

That is why the ISO 20022 website describes its purpose as *a single standardisation approach (methodology, process, repository) to be used by all financial standards initiatives*. The standard provides the grammar; the schemes provide the vocabulary and the rules.

## What it means for your stack

If you are building a payments platform, ISO 20022 should be a first-class input, not an edge-case adapter. That has a few concrete implications.

**Model the message, not the string.** Store and route payments as structured objects — parties, remittances, references — so that the information survives every hop. Flattening to a string and re-parsing loses the very value the standard adds.

**Treat the scheme as configuration.** Different networks and correspondents apply different rules. Keeping orchestration scheme-agnostic while applying scheme-specific profiles is what makes one engine serve many rails.

**Make reconciliation structural.** Structured messages make it possible to reconcile a payment against its reference fields deterministically. That is what turns a ledger from a record of amounts into a record of transactions.

## How Bank8 handles it

**Bank8**, the banking vertical of the Sentin8 platform, provides **ISO 20022 payment orchestration** across correspondents and schemes. The orchestration layer is scheme-agnostic — it processes payments using the global message standard — while each scheme's rules are applied as configuration rather than forked code.

The combination with the double-entry core ledger matters: once a payment is orchestrated, its effect on the books is an immutable double-entry posting, so the structured data is not just carried, it is reconciled.

## The short version

ISO 20022 is a shared way to describe financial messages, designed so that data travels intact and can be processed by machines without manual repair. The world's payment systems are converging on it, and a payments stack that models its messages structurally is positioned to take advantage of that convergence rather than be rewritten by it.

## Sources

- ISO 20022, *What is ISO 20022* — message definitions, repository, development and maintenance
- ISO 20022 message catalogue and financial repository
- Bank8 documentation: [Bank8 — banking, payments & Open Banking](/products/sentin8-platform/bank8)
