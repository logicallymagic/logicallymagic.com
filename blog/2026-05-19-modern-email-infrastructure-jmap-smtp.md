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

## JMAP: the modern client protocol

**JMAP** — the JSON Meta Application Protocol (RFC 8620) — is the most consequential change in the client layer in decades.

Designed for mobile and web environments, JMAP:

- **Batches method calls** in a single request, reducing round trips and improving battery life on mobile devices.
- **Separates structured data from binary data**, so uploads and downloads do not block API calls.
- **Uses push connections** to remove the need for polling.
- **Provides an efficient delta-update mechanism** — `/changes` and `/queryChanges` — so clients fetch only what changed.
- **Is designed to scale horizontally** to a very large number of users, with separate endpoints after login and a data model for sharing that does not allow data dependencies between accounts.

For users, the practical effect is efficient mobile clients, instant sync, and none of IMAP-idle battery drain. For operators, it is a protocol designed for the architecture modern systems actually use.

## Owning the communication layer

For a regulated business, email is business-critical data. Hosting it on infrastructure you control — with an audit trail — is a compliance and sovereignty advantage.

That is the business case for Email8:

- **Own your communication layer** rather than rent it from a provider whose compliance posture you do not control.
- **JMAP for the modern era** without abandoning existing clients.
- **Full-protocol mailbox access** so existing users and tools keep working during migration.
- **Collaboration beyond mail** — the data core treats mail, calendars, and contacts as one collaboration dataset instead of three silos.

## Migration without a big-bang cutover

One of the practical constraints in email is that you cannot ask every user to change tools on the same day.

Full-protocol mailbox access addresses this. Existing IMAP clients and tools continue to work alongside JMAP clients, so migration happens gradually rather than as a flag day. Users who adopt a JMAP client get the better experience; those who have not yet get a working mailbox.

## What Email8 provides

| Capability | Why it matters |
|---|---|
| **SMTP/LMTP transfer engine** | High-throughput, policy-aware mail transfer. |
| **Mail & collaboration data core** | One dataset for mail, calendars, and contacts. |
| **JMAP** | Modern, efficient client sync for web and mobile. |
| **Full-protocol mailbox access** | Compatibility with existing clients and tools. |
| **Sentin8 tenancy** | Per-tenant isolation for every mailbox, enforced by the platform. |

Because Email8 is a Sentin8 vertical, every mailbox inherits the platform's mandatory tenant isolation, zero-static-secret security, and audit trail.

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
