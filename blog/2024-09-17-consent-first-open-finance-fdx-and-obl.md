---
title: 'Consent-First Open Finance: FDX and OBL Adapters'
slug: consent-first-open-finance-fdx-and-obl
date: 2024-09-17
authors: [logicallymagic]
tags: [openfin8, open-finance, fdx, consent]
image: /img/blog/consent-first-open-finance-fdx-and-obl.jpg
description: 'Open finance is about more than banking data. Here is how a consent-first architecture with jurisdiction adapters works across FDX and OBL — and why one kernel beats many forks.'
---

![Consent-First Open Finance: FDX and OBL Adapters](/img/blog/consent-first-open-finance-fdx-and-obl.jpg)

Open banking started with a narrow promise: let a customer share their bank transaction data with a third party they chose. That promise has been kept unevenly, and in the meantime the idea has grown. **Open finance** extends the same principle to investments, insurance, pensions, payroll, and more — with the customer's consent as the constant.

Supporting more data families across more jurisdictions is where architecture matters. A consent-first design with adapters is the difference between one platform and five disconnected projects.

<!-- truncate -->

## Why open finance is more than open banking

The distinction is not just scope; it is a different kind of data.

Banking data is transactions and balances — episodic, structured, and well-understood. Open finance adds **investments** (holdings, trades, valuations), **insurance** (policies, cover, claims), **pensions** (contributions, projected benefits), and **payroll** (income, employment details). Each has its own schema, its own consent sensitivities, and its own regulatory framework.

That matters architecturally. A platform that models banking data as a special case will need a new data model for each new family. A platform that models **data families** as a general concept — each with a schema, a consent scope, and a set of providers — can add a family without rebuilding the consent and exchange machinery.

For an institution, the strategic implication is that the open-banking platform you build is the foundation for everything that follows.

## The standards landscape

Different markets have taken different paths, and the standards reflect that.

**FDX (Financial Data Exchange)** is a leading technical standards body for open finance, with broad membership across banks, fintechs, consumer advocates, and others. Its API standard defines a common data-sharing interface used across North America, with versions released on a regular cadence and an expanding scope beyond banking data into adjacent families such as payroll.

**OBL** — the Open Banking Limited standard used in the UK — has its own long-established read and write API conventions.

**Open Finance Brasil** covers investments, insurance, and pensions across phases. The EU's framework is moving toward an openFinance API standard, alongside PSD2-era open banking. Australia's **Consumer Data Right** is sector-agnostic by legislation, covering energy as well as banking.

The direction of travel is consistent across all of them: structured APIs, explicit consent, and registered recipients. The details differ — which is exactly what makes a shared architecture valuable.

## What a jurisdiction adapter actually adapts

Calling a market "an adapter" glosses over what differs between standards. A useful way to think about it is as a profile of differences:

- **Message shapes.** FDX uses a REST-JSON model organised around resources; OBL uses different endpoint paths and payload structures for read and write APIs.
- **Authentication.** FAPI profiles differ between markets — some rely heavily on mTLS, others on DPoP.
- **Registration and directory.** Each framework has its own process for registering a third party and publishing which providers exist.
- **Data schemas.** Account types, transaction categories, and data fields differ by market and by standard version.
- **Consent mechanics.** How consent is created, what it contains, whether it can be refreshed, and how revocation is signalled.

An adapter that only translates endpoints but ignores the schema and consent differences produces a superficial compatibility. A proper profile captures all of these, and the shared kernel enforces the invariants that must hold everywhere — consent validity, scope limits, data minimization, audit.

## Consent first — structurally

The defining property of a compliant open finance platform is that consent is not a screen; it is a boundary.

A consent-first architecture enforces several things at once:

- **No consent, no data.** Every provider route passes consent middleware — valid, unexpired, scope-covered — on top of row-level security. Revocation stops serving on the very next call.
- **Structurally, no bypass exists.** Consent is checked on every route, not only the routes developers remembered.
- **Two ledgers, one truth per side.** The provider's grant ledger and the recipient's consent registry live in separate tenants; no cross-tenant SQL ever.
- **Data minimization by construction.** Responses are projected to the granted clusters before serialization — narrowed by scope, product category, and requested fields.

That last point is worth dwelling on. Many data-access implementations hand back the full record and rely on the caller to ask only for what it needs. Consent-first means the provider never sends more than the granted scope, so minimization is enforced rather than promised.

## Why two ledgers?

The "two ledgers" design is worth explaining, because it is a deliberate security decision.

A consent relationship has two sides: the **provider** — the institution that holds the data — and the **recipient** — the third party that consumes it. Each side needs a record of the consent: the provider to enforce it, the recipient to know what it may access.

A naive design puts both records in the same table, or lets one side read the other's data. That creates a cross-tenant path: a bug in one side could expose the other's records.

Keeping the provider's grant ledger and the recipient's consent registry in **separate tenants** means there is no SQL that joins them. Each side sees only its own record. The two are reconciled through the protocol — a request carries the consent reference, and each side validates against its own ledger.

That is what "no cross-tenant SQL ever" means in practice.

## One kernel, many jurisdictions

The temptation, when supporting multiple markets, is to build each jurisdiction's integration separately. That creates forks: separate code paths, separate bugs, separate security reviews.

An adapter architecture avoids that. The entire implementation lives in a shared kernel — `openfin8-core` in the case of **OpenFin8** — and each jurisdiction adapter contributes only its profile and registration data. Adding a market becomes configuration, not a port.

That matters because the standards themselves change. A new FDX version, an updated OBL specification, a new regulator requirement — each is a profile change in one place, applied consistently across every deployment.

There is a security dimension too. In a forked codebase, a fix to the consent check has to be applied to every fork — and one will be missed. In a single kernel, the invariant is fixed once and holds everywhere.

## Data families as the roadmap

Open finance is explicitly structured to grow beyond banking. As standards expand to payroll, investments, and insurance, the platform's data model needs to treat those as new families on the same consent and exchange machinery.

For an institution, this means the platform you build for open banking should be the platform you extend for everything else. The consent model stays the same. The recipient registry stays the same. The governance stays the same. Only the data families are new.

## How OpenFin8 is built

**OpenFin8**, the open-finance vertical of the Sentin8 platform, is designed around this model:

| Service | Jurisdiction | Standard | Status |
|---|---|---|---|
| **OpenFin8:CA** | Canada | FDX v6.x | Serving |
| **OpenFin8:US** | United States | FDX v6.x | Serving |
| **OpenFin8:UK** | United Kingdom | OBL Read/Write API v3.1.x | In design |
| **OpenFin8:BR** | Brazil | Open Finance Brasil | Designed |
| **OpenFin8:EU** | European Union | Berlin Group openFinance | Designed |
| **OpenFin8:AU** | Australia | CDR | Designed |

Because the vertical inherits Sentin8's identity plane, live authorization, and mandatory tenant isolation, every consent decision is recorded in an evidence-grade audit trail and isolated per tenant by the platform.

## What to look for in a platform

If you are evaluating an open finance platform — or building one — the useful tests are:

1. **Is consent enforced structurally** on every provider route, with revocation taking effect on the next call?
2. **Is data minimization enforced** by projection to granted fields rather than relying on the caller?
3. **Are jurisdictions adapters** over one kernel, or separate forks?
4. **Can the same platform serve as data holder and data consumer**, or only one?
5. **Does it inherit an identity and audit plane**, or bolt one on?

Open finance is a long-term architecture, not a one-time integration. Building it consent-first and jurisdiction-agnostic means each new market and data family is an addition rather than a rewrite.

## Sources

- Financial Data Exchange — open finance standards, API releases, and Canada activity
- Open Banking Limited — Read/Write API standard (UK)
- Open Finance Brasil; Consumer Data Right (Australia); Berlin Group openFinance (EU)
- OpenFin8 documentation: [OpenFin8 — open finance](/products/sentin8-platform/openfin8)
- Related: [Open Banking as a Revenue Line](/blog/open-banking-as-a-revenue-line)
- Sentin8 platform: [sentin8.dev](https://sentin8.dev/)
- Platform source on GitHub: [github.com/Sentin8/sentin8](https://github.com/Sentin8/sentin8)
- OpenFin8 website: [openfin8.dev](https://openfin8.dev/)
- OpenFin8 source on GitHub: [github.com/OpenFin8/openfin8](https://github.com/OpenFin8/openfin8)
