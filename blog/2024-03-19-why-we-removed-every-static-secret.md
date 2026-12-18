---
title: 'Why We Removed Every Static Secret from the Platform'
slug: why-we-removed-every-static-secret
date: 2024-03-19
authors: [logicallymagic]
tags: [sentin8, security, zero-trust]
image: /img/blog/why-we-removed-every-static-secret.jpg
description: 'Static secrets are a liability in any threat model. Here is what it means to build a platform where secrets live only in live exchange — and why it changes the security conversation.'
---

![Why We Removed Every Static Secret from the Platform](/img/blog/why-we-removed-every-static-secret.jpg)

Most security incidents share a common ingredient: a credential that was supposed to be a secret and was not. An API key checked into a repository. A database password in a configuration file. A service token that never expired. The details vary; the shape is the same. Something long-lived was stolen, and everything it guarded was compromised.

**Sentin8** was built on the premise that the fix is not better rotation. It is the absence of static secrets altogether.

<!-- truncate -->

## What a static secret is

A static secret is a piece of credential material that is stored, held, and reused — an API key, a password, a long-lived token, a private key on disk. It is "static" because it does not change per use and because it exists in a place an attacker can find.

The problems with static secrets are structural, not accidental:

- **They can be harvested.** Anything stored can be copied — from a repo, an environment variable, a backup, a laptop, a build log.
- **They can be reused.** A stolen secret works until someone notices and rotates it — and often nobody notices for a long time.
- **They accumulate.** Every service, integration, and environment adds more of them, and the inventory grows faster than anyone can track.
- **They have to be rotated.** Rotation is disruptive, so it is done too rarely, which extends the exposure window.
- **They spread.** One secret is often shared across services, so a single leak compromises many systems at once.

Rotation is often presented as the mitigation. But rotation only shortens the exposure window. It does not eliminate the secret.

## Where static secrets come from

If static secrets are so obviously bad, why does every organization have thousands of them? The answer is that they were the easy path at every step.

**They are convenient.** A database connection string is one line of configuration. A service-to-service token is easy to generate and hand over. A static credential works without additional infrastructure.

**They work across boundaries.** A secret shared with a partner or a legacy system is a lowest-common-denominator mechanism — it does not require the other side to speak a modern identity protocol.

**They accrete.** Each integration adds one. Each new environment adds another. Each microservice multiplies them. Nobody designs a system with thousands of static secrets; they arrive one service at a time.

**They are invisible to most inventories.** Cloud providers and secret managers track the secrets *they* store, but secrets in config files, environment variables, CI variables, and source code live outside those systems.

The result is that the typical organization has a sprawling, largely untracked inventory of long-lived credentials.

## What "zero static secrets" actually means

It is worth being precise about what the claim covers, because "no secrets" is not literally possible — some trust anchor has to exist.

Zero static secrets means:

- **No long-lived credentials for authentication.** Services do not hold passwords, API keys, or long-lived tokens. They prove identity through live cryptographic exchange at the moment of use.
- **No static secret in configuration.** There is no secret in a repository or configuration file to find, because there is no static secret to store.
- **Nothing to rotate.** Credentials are not rotated because they do not persist. The operational burden disappears along with the risk.
- **Per-request proof.** Every interaction is authenticated by proof of possession tied to the specific exchange, not to a global key.

The trust anchor moves: instead of every service holding a secret, identity is anchored in a platform identity plane, and each request carries its own proof. The root of trust is a small, well-defined surface rather than thousands of distributed secrets.

## The mechanisms in practice

"Live exchange" is a family of techniques rather than a single protocol. The relevant ones have become standard building blocks:

**Mutual TLS and workload identity.** Instead of a password, a service presents a short-lived certificate bound to its workload identity — often issued automatically by the platform. A certificate is not a static secret; it is issued for a short period and rotated without human intervention.

**Proof-of-possession tokens.** Modern authorization uses sender-constrained tokens (for example, DPoP) so that possessing the token string is not enough — the caller must prove possession of a private key that never leaves the workload.

**Ephemeral credentials.** Databases, cloud services, and message brokers can issue short-lived credentials on demand, tied to a workload's identity. The credential exists for minutes, not months.

**Secretless brokers.** A proxy holds the actual credential on the server side and injects it on the connection, so the application never sees a secret at all.

**Identity planes.** The workload identity, its roles, and its permissions live in one place, so a platform can revoke access everywhere at once.

All of these share the same idea: replace long-lived material with short-lived proof tied to identity.

## What changes in practice

Removing static secrets is not a library swap. It changes how identity, authorization, and service communication work.

### Identity becomes the foundation

If services do not hold credentials, they must prove who they are through an identity plane. That plane needs to know every subject — service, user, or device — and what each is allowed to do.

### Authorization becomes live

Static secrets are often paired with static permission decisions baked in at issuance. When authorization is live, policy changes and revocations apply immediately everywhere — a compromised identity stops working the moment it is revoked, rather than at token expiry.

### Audit becomes evidence-grade

Every authorization decision is recorded with its evidence. Compliance reporting becomes a query rather than a project — and an incident investigation can reconstruct exactly what happened.

### Onboarding changes

Adding a service or a partner means binding it to an identity and policy, not exchanging a secret. That is more upfront work than copying a key — but it is the same work that makes the access revocable and auditable later.

## Why this matters to the business

Zero static secrets is not just a security posture. It changes what a platform can promise.

**Breach exposure shrinks.** Static secrets are involved in the majority of supply-chain and lateral-movement breaches. Eliminating them wholesale removes that attack surface permanently, rather than reducing it one rotation at a time.

**Audits get faster.** Evidence-grade audit journaling means an auditor can see the whole picture without assembling it by hand. That turns a months-long compliance scramble into a series of queries.

**Regulated markets open up.** Finance, healthcare, and government have the strictest expectations. A platform where tenancy isolation is mandatory and authorization is live can enter those markets without re-architecting.

**One platform, many products.** Because verticals share the identity plane, they inherit the same security model — one login, one policy engine, and one audit store across a portfolio rather than five separate implementations.

## How Sentin8 implements it

**Sentin8** is the post-quantum, zero-static-secret platform for regulated multi-vertical software. Its core properties:

| Capability | Why it matters |
|---|---|
| **Post-quantum cryptography** | Crypto-agility and PQ-safe key exchange ahead of regulatory deadlines. |
| **Zero static secrets** | Nothing to leak, rotate, or forget — secrets live only in live exchange. |
| **One identity plane** | A single source of truth for subjects, roles, and policy across verticals. |
| **Live authorization** | Policy changes and revocations apply immediately everywhere. |
| **Mandatory tenant isolation** | Every workload is isolated by default; multi-tenancy cannot be misconfigured away. |
| **Complete audit trail** | Evidence-grade audit journaling on every action. |

The verticals built on the platform — Bank8, OpenFin8, Wallet8, Exchange8, Trade8, Bill8, Serv8, Email8, Hotel8, Health8 — inherit this substrate. A new vertical does not re-solve security; it inherits the identity plane, the policy engine, and the audit store.

## Sources and further reading

- Sentin8 documentation: [Sentin8 — the post-quantum platform](/products/sentin8-platform/sentin8)
- Sentin8 Platform overview: [Sentin8 Platform](/products/sentin8-platform)
- Related: [Post-Quantum Cryptography: Getting Ready Before You Must](/blog/post-quantum-cryptography-getting-ready)
- Sentin8 platform: [sentin8.dev](https://sentin8.dev/)
- Platform source on GitHub: [github.com/Sentin8/sentin8](https://github.com/Sentin8/sentin8)
