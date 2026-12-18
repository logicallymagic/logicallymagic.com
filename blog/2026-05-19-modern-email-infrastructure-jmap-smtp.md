---
title: 'Modern Email Infrastructure: JMAP, SMTP and Protocol Access'
slug: modern-email-infrastructure-jmap-smtp
date: 2026-05-19
authors: [logicallymagic]
tags: [email8, email, jmap, standards]
image: /img/blog/modern-email-infrastructure-jmap-smtp.jpg
description: 'Email is business-critical data for regulated firms. Email8 builds an SMTP/LMTP transfer engine, a mail and collaboration data core with JMAP, and full-protocol mailbox access — from scratch.'
---

![Modern Email Infrastructure: JMAP, SMTP and Protocol Access](/img/blog/modern-email-infrastructure-jmap-smtp.jpg)

Email is the oldest protocol most organizations still run in production, and the one most likely to be hosted on infrastructure they do not control. For regulated businesses, that is a compliance and sovereignty problem. For users, it is a user-experience problem — IMAP was not designed for mobile.

**Email8** is a from-scratch email stack: the transfer engine that moves mail, the data core that stores it, and the protocol layer that clients talk to.

<!-- truncate -->

## Three layers of email

A modern email system is three things, and it is worth separating them.

**The transfer layer** moves mail between servers. SMTP has been the standard for decades; LMTP is a variant used for local delivery.

**The data core** stores mail and related collaboration data — calendars, contacts — and serves it to clients.

**The protocol layer** is how clients read and manage mail: IMAP, POP, and increasingly JMAP.

Most "modern email" offerings are wrappers around legacy open-source components. Email8 is built as each layer deliberately.

## What each protocol is for

The protocols in an email stack are not interchangeable; each has a specific job.

**SMTP (Simple Mail Transfer Protocol)** — the standard for delivering mail between servers, and for submission from a client to a mail server. It is the backbone of internet email. It defines how a message is addressed, how servers relay it, and how errors are reported.

**LMTP (Local Mail Transfer Protocol)** — a variant of SMTP used for delivering mail from a mail server to a local delivery agent or mailbox store. Unlike SMTP, which allows queueing at each hop, LMTP is designed for a final, synchronous delivery step.

**IMAP (Internet Message Access Protocol)** — the long-standing protocol for clients to read and manage mailboxes on a server. It works, and it is supported by virtually every mail client ever shipped. It was designed for a different era: a desktop client, a fast connection to the mail server, and no expectation of instant push on mobile.

**POP3** — a simpler protocol that downloads mail to a client. It is still supported for compatibility but is not a modern mailbox model.

**JMAP (JSON Meta Application Protocol)** — the modern client protocol, standardised as IETF RFC 8620 and related specifications. It is the one designed for mobile, web, and multi-account use cases.

## What makes IMAP hard to modernise

It is worth understanding why IMAP persists and why it is unsatisfactory for modern clients.

IMAP is a text-based, stateful protocol. A client connects, selects a mailbox, and issues commands. Synchronisation relies on the client tracking UIDs and flags and issuing incremental fetches. Push notification depends on the server supporting `IDLE` — a connection held open waiting for a change — which is expensive on mobile devices because a persistent connection drains battery.

For a web mail client, IMAP is typically wrapped by a server-side layer that converts IMAP into something efficient for the browser. For mobile apps, the same problem: the app either holds an IDLE connection or polls.

The result is that most modern email clients do not speak IMAP directly — they interact with a server component that does. That architecture is workable but means the client experience is limited by what the intermediate layer exposes.

## JMAP: the modern client protocol

**JMAP** — the JSON Meta Application Protocol (RFC 8620) — is the most consequential change in the client layer in decades.

Designed for mobile and web environments, JMAP:

- **Batches method calls** in a single request, reducing round trips and improving battery life on mobile devices.
- **Separates structured data from binary data**, so uploads and downloads do not block API calls.
- **Uses push connections** to remove the need for polling.
- **Provides an efficient delta-update mechanism** — `/changes` and `/queryChanges` — so clients fetch only what changed.
- **Is designed to scale horizontally** to a very large number of users, with separate endpoints after login and a data model for sharing that does not allow data dependencies between accounts.

For users, the practical effect is efficient mobile clients, instant sync, and none of IMAP-idle battery drain. For operators, it is a protocol designed for the architecture modern systems actually use.

A few details make JMAP concrete:

- **A session resource** describes the server's capabilities and the accounts the user has access to.
- **Standard methods** follow a convention — `Foo/get`, `Foo/set`, `Foo/changes`, `Foo/query` — which makes the API predictable.
- **Result references** let a client chain calls in one request, so a query can feed a fetch without a round trip.
- **Push** works through an event source or a push subscription, so the server notifies the client on change.
- **Blobs** handle attachments and other binary data separately from the structured API.

The design goal is efficiency: batch what can be batched, fetch only what changed, and push rather than poll.

## Owning the communication layer

For a regulated business, email is business-critical data. Hosting it on infrastructure you control — with an audit trail — is a compliance and sovereignty advantage.

That is the business case for Email8:

- **Own your communication layer** rather than rent it from a provider whose compliance posture you do not control.
- **JMAP for the modern era** without abandoning existing clients.
- **Full-protocol mailbox access** so existing users and tools keep working during migration.
- **Collaboration beyond mail** — the data core treats mail, calendars, and contacts as one collaboration dataset instead of three silos.

## Why collaboration data matters

Email is rarely just mail. A calendar invitation arrives as a message; contacts are referenced in messages; tasks and shared items live alongside inboxes.

Legacy stacks treat these as separate products with separate stores — which is why the same person appears differently in your mail and your calendar, and why a shared calendar is an integration rather than a feature.

A collaboration data core treats mail, calendars, and contacts as one dataset. That has practical benefits:

- **One identity** for a sender, attendee, or contact.
- **One access model** for sharing and permissions.
- **One search** across mail and calendar.
- **One sync** for clients — a JMAP client sees the unified data.

## Migration without a big-bang cutover

One of the practical constraints in email is that you cannot ask every user to change tools on the same day.

Full-protocol mailbox access addresses this. Existing IMAP clients and tools continue to work alongside JMAP clients, so migration happens gradually rather than as a flag day. Users who adopt a JMAP client get the better experience; those who have not yet get a working mailbox.

That is why the full-protocol mailbox access is not a legacy checkbox; it is what makes migration feasible. The old clients are an escape hatch while the new experience rolls out.

## What Email8 provides

| Capability | Why it matters |
|---|---|
| **SMTP/LMTP transfer engine** | High-throughput, policy-aware mail transfer. |
| **Mail & collaboration data core** | One dataset for mail, calendars, and contacts. |
| **JMAP** | Modern, efficient client sync for web and mobile. |
| **Full-protocol mailbox access** | Compatibility with existing clients and tools. |
| **Sentin8 tenancy** | Per-tenant isolation for every mailbox, enforced by the platform. |

Because Email8 is a Sentin8 vertical, every mailbox inherits the platform's mandatory tenant isolation, zero-static-secret security, and audit trail.

## A note on email sovereignty

For many organizations, email is the largest single store of business communications — contracts, negotiations, client correspondence, support history. That makes it a regulatory asset and a compliance liability at the same time.

Hosting it on infrastructure you control matters for several reasons:

- **Data residency** — regulations may require certain data to remain in specific jurisdictions.
- **Audit** — you need access to logs and mailbox activity for compliance review.
- **Retention** — legal retention and deletion obligations must be enforceable.
- **Egress** — moving data off a provider's platform can be slow and expensive.

A sovereign email stack gives the institution control over those dimensions.

## Who it is for

- **Enterprises and regulated firms** that need sovereign, auditable email infrastructure.
- **Platform companies** offering communication products to their customers.
- **MSPs and telcos** modernizing legacy mail stacks.

## A practical evaluation checklist

If you are considering an email platform:

1. **Does it support JMAP** for modern clients, or only IMAP?
2. **Does it support full-protocol access** so migration need not be a flag day?
3. **Is the transfer engine policy-aware** — can it apply rules at the point of transfer?
4. **Is the collaboration data unified** — mail, calendars, contacts in one dataset?
5. **Is tenancy isolated** by the platform rather than the application?

## Sources

- IETF, *RFC 8620 — The JSON Meta Application Protocol (JMAP)* (July 2019)
- Email8 documentation: [Email8 — modern email infrastructure](/products/sentin8-platform/email8)
- Email8 site: [email8.dev](https://email8.dev/)
- Sentin8 platform: [sentin8.dev](https://sentin8.dev/)
- Platform source on GitHub: [github.com/Sentin8/sentin8](https://github.com/Sentin8/sentin8)
- Email8 source on GitHub: [github.com/Email8-dev/email8](https://github.com/Email8-dev/email8)
