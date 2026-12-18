---
title: 'The Post-Quantum Enterprise: A Readiness Checklist'
slug: the-post-quantum-enterprise-a-readiness-checklist
date: 2026-09-15
authors: [logicallymagic]
tags: [sentin8, post-quantum, security, checklist]
image: /img/blog/the-post-quantum-enterprise-a-readiness-checklist.jpg
description: 'A practical readiness checklist for post-quantum migration — inventory, crypto-agility, long-lived data, hybrid key exchange, and eliminating static secrets.'
---

![The Post-Quantum Enterprise: A Readiness Checklist](/img/blog/the-post-quantum-enterprise-a-readiness-checklist.jpg)

Post-quantum cryptography stopped being speculative in 2024, when NIST finalized its first three standards. In 2026 the question for most organizations is no longer *whether* to migrate but *where to start*.

This is a practical checklist — not a prediction of timelines, but the work that has to happen regardless of when a quantum computer arrives.

<!-- truncate -->

## Why readiness is a multi-year project

The algorithms exist. The migration is the hard part.

Asymmetric cryptography is embedded throughout an enterprise: TLS endpoints, certificate chains, signing services, token issuance, key exchange, hardware security modules, third-party integrations. Each is a place where an algorithm is used, and each will eventually need to change.

Add to that the **harvest now, decrypt later** problem: data captured today may be decrypted years from now. Anything that must stay confidential for a long time — health records, financial histories, government data, intellectual property — is already at risk.

That combination means readiness work done now has value even before a threat materializes.

## The checklist

### 1. Inventory asymmetric cryptography

You cannot migrate what you cannot see. Build an inventory of where asymmetric cryptography is used:

- TLS endpoints and certificate chains
- Digital signing and verification services
- Token issuance and validation (OAuth, JWT, OIDC)
- Key exchange and session establishment
- Hardware security modules and key management systems
- Third-party integrations and SDKs

For each, record the algorithm, the key size, and the expected lifetime of the data it protects.

### 2. Flag long-lived confidential data

Not every system is equally urgent. The highest priority is data that must remain confidential for a decade or more and is transmitted or stored under current cryptography. Those systems justify early action; short-lived session data is lower priority.

### 3. Find crypto-agility gaps

Crypto-agility is the ability to swap cryptographic primitives without re-architecting. Gaps look like:

- Algorithms hard-coded in services or configuration.
- Certificate pinning that assumes a specific algorithm.
- Protocols or libraries that do not support post-quantum primitives.
- Hardware or firmware that cannot be updated.

Every gap is a project to close before the migration can start.

### 4. Adopt hybrid key exchange

Most practical deployments pair a post-quantum algorithm with a classical one — a hybrid — so the connection remains secure if either is broken. Supporting hybrid key exchange is a concrete, achievable milestone and a sensible step before full replacement.

### 5. Eliminate static secrets

Static secrets are a migration problem as well as a security one. Every long-lived key, password, or API key has to be re-keyed in a post-quantum world. A platform where secrets live only in live exchange has nothing to rotate and nothing to harvest.

This is a significant architectural commitment, but it pays off twice: it removes a class of breach risk today and a class of migration work later.

### 6. Map the standards

The post-quantum standards are known. Plan against them:

- **FIPS 203 — ML-KEM** (key encapsulation, based on CRYSTALS-Kyber). The primary standard for general encryption, with comparatively small keys and fast operation.
- **FIPS 204 — ML-DSA** (digital signatures, based on CRYSTALS-Dilithium). The primary standard for digital signatures.
- **FIPS 205 — SLH-DSA** (hash-based signatures, based on SPHINCS+). A backup signature method built on a different mathematical approach.
- **FN-DSA** (based on FALCON, when finalized). The fourth signature standard, planned for a later release.

Track certification and interoperability requirements relevant to your industry and auditors.

A practical note on the standards: they are **final**, not drafts. NIST's message when releasing them was that organisations should begin integrating them immediately rather than waiting for future standards — the later algorithms are backups, not replacements.

### 7. Treat audit as required

A transition you cannot verify is not a transition. Evidence-grade audit journaling lets you confirm which systems are using which algorithms, when, and for what. Plan for it.

## A phased migration plan

The checklist items are not a sequence of one-off tasks; they map onto a phased programme that typically spans several years.

**Phase 1 — Discover (months 0–6).** Inventory asymmetric cryptography, identify long-lived data, and document the crypto-agility gaps. This is mostly analysis, and it is the phase most often skipped.

**Phase 2 — Pilot (months 6–18).** Adopt hybrid key exchange in a contained environment. Test certificate chains and signature schemes with ML-KEM and ML-DSA. Measure performance and size impacts. Build the operational tooling to manage the change.

**Phase 3 — Scale (months 18–36).** Roll out hybrid key exchange broadly, replace internal signing where feasible, and begin the certificate-authority migration. Update vendor contracts and hardware refresh cycles.

**Phase 4 — Complete (months 36+).** Move to post-quantum-only where the risk profile warrants it, complete the retirement of classical algorithms where required, and confirm the migration through audit.

The phases overlap in practice, and the exact timing depends on the organisation's risk profile and regulatory obligations. But the shape — discover, pilot, scale, complete — is the same for most enterprises.

## Who is doing this already

Post-quantum migration is not purely theoretical. Several communities have been moving:

- **Government and national security** — agencies have published migration guidance and timelines for critical systems.
- **Standards bodies** — NIST's standards are the foundation; other bodies are publishing profiles and testing programmes.
- **Browser and TLS ecosystems** — hybrid key exchange has been deployed in mainstream TLS implementations, giving the internet a first practical exposure to post-quantum algorithms.
- **Financial and critical infrastructure** — regulators have been signalling expectations for cryptographic inventory and migration planning.

Watching those programmes is a useful way to calibrate your own timeline.

## Where platforms help

A platform built with crypto-agility and zero static secrets from the start is much easier to migrate than one retrofitted.

**Sentin8** is designed around that assumption:

- **Post-quantum cryptography** — crypto-agility and PQ-safe key exchange ahead of regulatory deadlines.
- **Zero static secrets** — nothing to leak, rotate, or forget.
- **One identity plane** — a single source of truth for subjects, roles, and policy.
- **Live authorization** — policy changes and revocations apply immediately everywhere.
- **Mandatory tenant isolation** — isolation enforced by the platform, not configured.
- **Complete audit trail** — evidence-grade journaling on every action.

Because each Sentin8 vertical — Bank8, OpenFin8, Wallet8, Exchange8, Trade8, Bill8, Serv8, Email8, Hotel8, Health8 — inherits that substrate, post-quantum readiness is a property of the whole portfolio rather than a separate programme.

## What not to do

- **Don't wait for the "final" standard.** The principal standards are finalized; future standards are backups.
- **Don't assume symmetric cryptography is the problem.** AES is manageable with larger keys; asymmetric is the sharp edge.
- **Don't treat rotation as a fix.** Rotation shortens exposure; it does not remove static secrets.
- **Don't treat this as an IT-only project.** It touches architecture, procurement, vendor contracts, and audit.
- **Don't underestimate the size and performance impact.** Post-quantum keys and signatures are larger; handshake messages are bigger; some constrained hardware cannot accommodate them. Those are engineering problems to plan for, not surprises to discover late.
- **Don't assume the migration is once and done.** Algorithms can be broken; crypto-agility is the ability to change again. A migration that leaves the platform just as rigid as before has solved only the current problem.

## Sources

- NIST, *NIST Releases First 3 Finalized Post-Quantum Encryption Standards* (August 13, 2024)
- FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA)
- Sentin8 documentation: [Sentin8 — the post-quantum platform](/products/sentin8-platform/sentin8)
- Related: [Post-Quantum Cryptography: Getting Ready Before You Must](/blog/post-quantum-cryptography-getting-ready)
- Sentin8 platform: [sentin8.dev](https://sentin8.dev/)
- Platform source on GitHub: [github.com/Sentin8/sentin8](https://github.com/Sentin8/sentin8)
